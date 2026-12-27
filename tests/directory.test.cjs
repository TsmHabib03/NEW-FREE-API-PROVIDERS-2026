const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const source = file => fs.readFileSync(path.join(root, file), 'utf8');
const templates = new Map(Array.from(source('index.html').matchAll(/<template id="([^"]+)">([\s\S]*?)<\/template>/g),
  ([, id, innerHTML]) => [id, { innerHTML }]
));

// A DOM double exercises the real event handlers and generated markup. It does
// not claim to verify browser rendering, accessibility trees or native focus.
const RELEASE_TIME = Date.parse('2026-12-09T08:00:00Z');
const FUJCLOUD_RELEASE_TIME = Date.parse('2026-12-10T10:00:00Z');
const PREVIOUS_NEW_PROVIDERS = ['omniai', 'turborouter', 'aetherai', 'byesu', 'freegg'];
const NOUS_RELEASE_TIME = Date.parse('2026-12-14T10:00:00Z');
const DEC15_RELEASE_TIME = Date.parse('2026-12-15T11:00:00Z');
const DEC17_RELEASE_TIME = Date.parse('2026-12-17T05:24:45Z');
const SUB2API_RELEASE_TIME = Date.parse('2026-12-18T13:33:43Z');
const JARVIS_RELEASE_TIME = Date.parse('2026-12-20T11:16:52Z');
const NEW_PROVIDERS = ['venice', 'routixai', 'openminds', 'patchbay', 'windflow', 'nous', 'fujcloud', 'omniai', 'turborouter', 'aetherai', 'byesu'];
const ROUTIX_NEW_PROVIDERS = NEW_PROVIDERS;
const CURRENT_NEW_PROVIDERS = ['salgrouter', 'kekeai', 'slexer', 'chatflowsai', 'threerouter', 'eazydata', 'a6api', 'linuxcache', 'tokenfuture', 'anytoken', 'jarvisai', 'sub2api', '12zx', 'adaptionlabs', ...NEW_PROVIDERS];
const EXO_KEY = 'aip2026.exo-switch';
const exoRecord = disposition => JSON.stringify({ version: '2026-12-v1', disposition });
const NOTICE_KEY = 'aip2026.community-notice';
const noticeRecord = disposition => JSON.stringify({ version: '2026-11-v1', disposition });
function harness(fixtures, options = {}) {
  const nodes = new Map(), events = {}, windowEvents = {};
  const animations = [];
  let document;
  class Element {
    constructor(selector) {
      this.selector = selector; this.dataset = {}; this.attributes = {};
      this.hidden = /modal|backdrop/.test(selector); this.inert = false;
      this.innerHTML = ''; this.textContent = ''; this.value = '';
      this.offsetParent = {}; this.style = {}; this.listeners = {};
      this.isConnected = true; this.scrollTop = 0;
      this.classes = new Set();
      this.classList = {
        add: name => this.classes.add(name), remove: name => this.classes.delete(name),
        contains: name => this.classes.has(name),
        toggle: (name, on) => on ? this.classes.add(name) : this.classes.delete(name)
      };
    }
    matches(selector) { return this.selector === selector; }
    closest(selector) { return selector.split(',').some(item=>this.matches(item.trim())) ? this : null; }
    setAttribute(name, value) { this.attributes[name] = String(value); }
    removeAttribute(name) { delete this.attributes[name]; }
    focus() { document.activeElement = this; }
    contains(element) { return element === this || element.scope === this.selector; }
    scrollIntoView(options) { this.scrolled = options; }
    animate(frames, timing) { const animation={frames,timing,canceled:false,cancel() { this.canceled=true; }};animations.push(animation);return animation; }
    getBoundingClientRect() { return this.rect || { top:0, bottom:100, height:100 }; }
    addEventListener(type, callback) { this.listeners[type] = callback; }
    querySelector(selector) { return get(selector); }
    querySelectorAll(selector) { return queryAll(selector, this); }
  }
  const get = selector => {
    if (!nodes.has(selector)) nodes.set(selector, new Element(selector));
    return nodes.get(selector);
  };
  const noticeOpeners = [get('[data-community-open]'), new Element('[data-community-open]')];
  noticeOpeners.forEach(opener => { opener.hidden = true; });
  const queryAll = (selector, scope) => {
    if (selector === '[data-arrival]') {
      const markup = get('#new-providers').outerHTML || get('[data-provider-grid]').innerHTML;
      return [...markup.matchAll(/data-arrival="([^"]+)"/g)].map(([,id])=> {
        const el=get('[data-arrival="'+id+'"]');el.dataset.arrival=id;return el;
      });
    }
    if (selector === '[data-arrival][aria-pressed="true"]') return queryAll('[data-arrival]').filter(el=>el.attributes['aria-pressed']==='true');
    if (selector === '[data-collection]') return collections;
    if (selector === '[data-community-open]') return noticeOpeners;
    if (selector === '[data-theme-toggle]') return [get(selector)];
    if (selector === 'meta[name="theme-color"]') return [get(selector)];
    if (selector === '.topbar,.directory-intro,.directory-main,.footer')
      return selector.split(',').map(get);
    if (selector.includes('a[href]') || selector.includes('button,input')) {
      const controls = scope?.selector === '[data-exo-modal]'
        ? ['[data-exo-close]', '[data-exo-tab]', '[data-exo-larger]', '[data-exo-cta]', '[data-exo-discover]']
        : scope?.selector === '[data-community-modal]'
        ? ['[data-community-close]', '[data-community-acknowledge]']
        : scope?.selector === '[data-guide-modal]'
          ? ['[data-guide-close]', '[data-copy-code]', '[data-guide-link]']
          : scope?.selector === '.filter-sidebar'
            ? ['[data-filters-close]', 'filter-input'] : ['[data-prov-close]', '[data-guide-open]'];
      return controls.map(selector => { const el = get(selector); el.scope = scope?.selector; return el; });
    }
    return [];
  };
  document = {
    body: get('body'), documentElement: get('html'), activeElement: get('initial-focus'),
    querySelector: get, querySelectorAll: queryAll,
    getElementById: id => templates.get(id) ?? null,
    addEventListener: (type, cb) => events[type] = cb
  };
  const querySelector = document.querySelector;
  document.querySelector = selector => selector === '[data-arrival][aria-pressed="true"]'
    ? queryAll(selector)[0] || null : querySelector(selector);
  document.documentElement.dataset.theme = 'light';
  const collections = ['all', 'picks', 'newapi', 'recommended', 'offline'].map(key => {
    const el = new Element('[data-collection]'); el.dataset.collection = key; return el;
  });
  const storage = options.storage || new Map(options.fresh ? [] : [[NOTICE_KEY, noticeRecord('dismissed')]]);
  const session = options.session || new Map();
  const makeStorage = (map, name) => ({
    getItem(key) { if (options[name + 'ReadFails']) throw Error('Storage blocked'); return map.get(key) ?? null; },
    setItem(key, value) { if (options[name + 'WriteFails']) throw Error('Storage full'); map.set(key, value); }
  });
  const localApi = makeStorage(storage, 'local'), sessionApi = makeStorage(session, 'session');
  const window = { innerWidth: 1440, addEventListener: (type, cb) => windowEvents[type] = cb, scrollBy(options) { this.scrolled=options; }, directoryLoadFailed() {
    get('[data-directory-loading]').hidden=true;get('[data-directory-error]').hidden=false;get('[data-search-empty]').hidden=true;
  } };
  if (options.initialSearch) get('[data-search-input]').value=options.initialSearch;
  if (options.iconFailure) window.lucide={createIcons() { throw Error('Icon unavailable'); }};
  if (options.reducedMotion !== undefined) window.matchMedia=()=>({matches:options.reducedMotion});
  Object.defineProperties(window, {
    localStorage: { get() { if (options.localGetterFails) throw Error('Storage blocked'); return localApi; } },
    sessionStorage: { get() { if (options.sessionGetterFails) throw Error('Storage blocked'); return sessionApi; } }
  });
  for (const selector of ['[data-community-title]', '[data-community-panel]', '[data-community-reading]', '[data-community-close]', '[data-community-acknowledge]']) get(selector).scope = '[data-community-modal]';
  if (options.missingReading) nodes.set('[data-community-reading]', null);
  // Community regressions exercise their campaign independently; promotion cases opt in.
  if (!options.promo) nodes.set('[data-exo-modal]', null);
  for (const selector of ['[data-exo-title]', '[data-exo-panel]']) get(selector).scope = '[data-exo-modal]';
  const context = vm.createContext({
    document, window,
    location: { href: 'http://localhost:8080/index.html#main-content', hash: '#main-content' }, URL, HTMLElement: Element,
    HTMLImageElement: Element, navigator: {}, console, setTimeout, clearTimeout,
    Date: class extends Date { static now() { return options.now ?? Date.now(); } },
    localStorage: localApi
  });
  vm.runInContext(source('js/providers.js'), context);
  if (fixtures) context.window.PROVIDERS = fixtures;
  vm.runInContext(source('js/adapters.js'), context);
  vm.runInContext(source('js/views.js'), context);
  const emit = (type, target, rest = {}) => {
    const event = { target, key: '', preventDefault() { this.prevented = true; }, ...rest };
    events[type](event); return event;
  };
  const target = (selector, dataset = {}) => Object.assign(new Element(selector), { dataset });
  const change = (group, value, checked = true) => {
    const el = target('[data-filter-group]', { filterGroup: group });
    el.value = value; el.checked = checked; emit('change', el);
  };
  const search = query => {
    get('[data-search-input]').value = query;
    get('[data-search-input]').listeners.input();
  };
  const ids = () => [...new Set([...get('[data-provider-grid]').innerHTML.matchAll(/data-provider-id="([^"]+)"/g)].map(m => m[1]))];
  return { context, get, emit, target, change, search, ids, document, windowEvents, storage, session, animations };
}

test('removed promotional campaign is absent from both public pages', () => {
  for (const page of ['index.html', 'setup.html']) {
    assert.doesNotMatch(source(page), /gridbot|emotradex|promo-banners|gridbot-campaign|data-gridbot|promo-footer/i);
  }
  for (const file of ['js/gridbot-campaign.js', 'js/promo-banners.js', 'css/gridbot-campaign.css', 'css/promo-banners.css']) {
    assert.equal(fs.existsSync(path.join(root, file)), false);
  }
});

test('Vercel Web Analytics loads only on its production hostname', () => {
  for (const page of ['index.html', 'setup.html']) assert.match(source(page), /js\/vercel-analytics\.js/);
  const sourceCode = source('js/vercel-analytics.js');
  const load = hostname => {
    const scripts = [];
    const window = {};
    const context = vm.createContext({
      window,
      location: { hostname },
      document: { createElement: () => ({}), head: { appendChild: script => scripts.push(script) } }
    });
    vm.runInContext(sourceCode, context);
    return { window, scripts };
  };
  const production = load('new-free-api-providers-2026.vercel.app');
  assert.equal(production.scripts.length, 1);
  assert.equal(production.scripts[0].src, '/_vercel/insights/script.js');
  assert.equal(production.scripts[0].defer, true);
  production.window.va('pageview');
  assert.equal(production.window.vaq.length, 1);
  assert.equal(load('api-hub-2026.tsmhabib03.workers.dev').scripts.length, 0);
  assert.equal(load('localhost').scripts.length, 0);
});

test('Exo Switch opens automatically on a fresh directory visit', () => {
  const h=harness(null,{promo:true,fresh:true});
  assert.equal(h.get('[data-exo-modal]').hidden,false);
});

test('canonical order covers all records once and preserves approved pins and installed order', () => {
  const h=harness(), A=h.context.window.Adapters;
  assert.equal(A.providers.length,96);
  assert.equal(A.canonical.length,96);
  assert.equal(new Set(A.canonical.map(p=>p.id)).size,96);
  assert.deepEqual(Array.from(A.pins,p=>p.id),['pixrouter','jarvisai','chatflowsai','xingchiapi','omniai','agentrouter']);
  assert.ok(A.sections.find(s=>s.key==='paid').items.some(p=>p.id==='freegg'));
  assert.ok(A.sections.find(s=>s.key==='gateways').items.some(p=>p.id==='tokenforge'));
  assert.equal(A.sections[0].key,'installed');
  assert.deepEqual(Array.from(A.sections.find(s=>s.key==='installed').items,p=>p.id),['utim','qoder','zcode','freepi','omnirush','marsai','qronos']);
  assert.equal(A.sections.find(s=>s.key==='disabled').items.length,20);
  assert.ok(A.sections.find(s=>s.key==='gateways').items.some(p=>p.id==='seekai'));
  assert.deepEqual(Array.from(A.sections.find(s=>s.key==='review').items,p=>p.id),['geminiapi','fxqidian']);
  assert.equal(A.providers.some(p=>p.id==='larperrouter'),false);
  assert.equal(A.providers.find(p=>p.id==='helyx').status,'off');
  const markup=h.get('[data-provider-grid]').innerHTML;
  assert.match(markup,/id="panel-review" hidden/);
  assert.match(markup,/id="panel-disabled" hidden/);
  assert.match(markup,/data-section-expand="conditional"[^>]*>Show all \(8\)/);
});

test('approved badges, exact referral URLs, current models and logo reuse remain intact', () => {
  const A=harness().context.window.Adapters, by=id=>A.providers.find(p=>p.id===id);
  assert.ok(by('pixrouter').badges.includes('Image Generation'));
  assert.equal(by('pixrouter').signupCredit,false);
  assert.equal(by('pixrouter').noCard,false);
  assert.equal(by('seekai').status,'live');
  assert.equal(by('seekai').url,'https://seekai.cc/sign-up?aff=kwMe');
  assert.ok(A.isReturned(by('seekai')));
  assert.equal(by('seekai').signupCredit,false);
  assert.ok(by('tokenforge').badges.includes('Starter credit (amount not confirmed)'));
  assert.ok(!by('artbloom').badges.includes('Back'));
  assert.ok(by('omnirush').badges.includes('Unverified'));
  assert.equal(by('aetherai').url,'https://aether.cesiummc.space/sign-up?aff=XfVv');
  assert.equal(by('byesu').url,'https://byesu.com/sign-up?aff=CCci');
  assert.ok(by('aetherai').badges.includes('Referral'));
  assert.ok(by('byesu').badges.includes('Referral'));
  assert.equal(by('aetherai').logo,by('gorouter').logo);
  assert.deepEqual(Array.from(by('agentrouter').models),['gpt-6-astra','gpt-6.1-sol','gpt-5.6-sol']);
  assert.equal(by('tokenforge').models.length,11);
});

test('TokenFuture and A6API use only supplied referral actions and their intended logos', () => {
  const h=harness(), {Adapters:A, Views:V}=h.context.window;
  const tokenfuture=A.providers.find(p=>p.id==='tokenfuture');
  const a6api=A.providers.find(p=>p.id==='a6api');
  assert.ok(tokenfuture && a6api);
  assert.equal(tokenfuture.url,'https://tokenfuture.si/register?aff=FP923D996NFS');
  assert.equal(tokenfuture.logo,'assets/xingchiapi-logo.svg');
  assert.ok(tokenfuture.models.includes('GPT 6.3 Astra'));
  assert.match(tokenfuture.blurb,/usage-based billing/);
  assert.equal(a6api.url,'https://a6api.ai/?auth=register&aff=nF6E');
  assert.equal(a6api.logo,'assets/a6api-logo.png');
  assert.ok(a6api.models.includes('GPT 6.3 Astra'));
  assert.match(a6api.offer,/unverified/i);
  assert.deepEqual(Array.from(A.newItems(Date.parse('2026-12-22T12:00:00Z')).slice(0,3),p=>p.id),['a6api','linuxcache','tokenfuture']);
  assert.ok(tokenfuture.newListing.siteLive && a6api.newListing.siteLive);
  for(const provider of [tokenfuture,a6api]) {
    assert.ok(fs.existsSync(path.join(root,provider.logo)));
    const card=V.cardMarkup(provider);
    assert.ok(card.includes('href="'+provider.url.replaceAll('&','&amp;')+'"'));
  }
});

test('Anytoken is searchable and filterable with its supplied actions', () => {
  const h=harness(), {Adapters:A,Views:V}=h.context.window;
  const anytoken=A.providers.find(p=>p.id==='anytoken');
  assert.ok(anytoken);
  assert.equal(anytoken.url,'https://anytoken.us.ci/sign-up?aff=TCe0');
  assert.equal(anytoken.officialUrl,'https://anytoken.us.ci/');
  assert.equal(anytoken.logo,'assets/gorouterlogo.png');
  assert.equal(anytoken.status,'review');
  assert.equal(anytoken.serviceType,'AI API Gateway');
  assert.deepEqual(Array.from(anytoken.models),['OpenAI','Claude','Gemini','DeepSeek','Qwen','Llama']);
  assert.equal(anytoken.metrics,undefined);
  assert.ok(A.matches(anytoken,'Anytoken'));
  assert.ok(A.filters.find(group=>group.key==='category').options.some(option=>option.value==='AI API Gateway'));
  assert.ok(fs.existsSync(path.join(root,anytoken.logo)));
});

test('Anytoken appears in Recently Added as an owner-submitted listing pending review', () => {
  const now=Date.parse('2026-12-21T07:00:00Z'),h=harness(null,{now}),{Adapters:A,Views:V}=h.context.window;
  const provider=A.providers.find(p=>p.id==='anytoken');
  assert.ok(provider);
  assert.equal(A.isNew(provider,Date.parse('2026-12-20T15:59:59+08:00')),false);
  assert.ok(A.newItems(now).includes(provider));
  assert.equal(provider.status,'review');
  assert.equal(provider.newListing.siteLive,undefined);
  const markup=h.get('[data-provider-grid]').innerHTML;
  assert.match(markup,/data-arrival="anytoken"/);
  const card=V.cardMarkup(provider,'new');
  assert.match(card,/href="https:\/\/anytoken\.us\.ci\/sign-up\?aff=TCe0"/);
  assert.match(card,/Needs review/);
  assert.match(card,/Owner-submitted/);
  assert.doesNotMatch(card,/>Checked</);
  assert.match(card,/Not tested for inference/);
});

test('new and returning gateways appear in Recently Added with their exact destinations', () => {
  const now = Date.parse('2026-12-26T14:00:00Z');
  const h = harness(null, {now}), {Adapters:A, Views:V} = h.context.window;
  const links = {
    kekeai: 'https://api.keketoken.com/register?aff=eP2d',
    slexer: 'https://slexer.in/r/SLX7316',
    chatflowsai: 'https://ai.chatflowsai.com/affiliate',
    threerouter: 'https://www.threerouter.com/register?aff=JFSEE6WJFQPE'
  };
  assert.deepEqual(Array.from(A.newItems(now).slice(0,4),p=>p.id),Object.keys(links));
  for (const [id,url] of Object.entries(links)) {
    const p = A.providers.find(item => item.id === id);
    assert.equal(p.url,url);
    assert.equal(p.newListing.accountPath,url);
    assert.equal(A.isNew(p,now-864e5),false);
    assert.ok(A.isLive(p) && A.matches(p,p.name));
    assert.ok(fs.existsSync(path.join(root,p.logo)));
    assert.ok(h.get('[data-provider-grid]').innerHTML.includes('data-arrival="'+id+'"'));
    assert.ok(V.cardMarkup(p,'new').includes('href="'+url+'"'));
    V.openProvider(id);
    assert.ok(h.get('.prov-act').innerHTML.includes('href="'+url+'"'));
    V.closeModal();
  }
  const by = id => A.providers.find(p => p.id === id);
  assert.equal(by('kekeai').logo,by('gorouter').logo);
  assert.equal(by('slexer').logo,'assets/slexer.png');
  assert.deepEqual([...by('slexer').models],['Claude','OpenAI','DeepSeek','Gemini','Grok','Meta','Mistral','Qwen']);
  assert.deepEqual([...new Set(JSON.stringify(by('slexer')).match(/https:[^"]+/g))],[links.slexer]);
  for (const id of ['threerouter','chatflowsai']) {
    assert.ok(A.isReturned(by(id)));
    assert.equal(A.listingDate(by(id)),'2026-12-26');
    assert.ok(by(id).addedAt < by(id).returnedAt);
  }
});

test('Salgrouter leads Recently Added with its referral, icon and SmartRouter details', () => {
  const now=Date.parse('2026-12-27T14:16:00Z'), h=harness(null,{now});
  const {Adapters:A, Views:V}=h.context.window;
  const url='https://api.ai.salgr.top/router/?ref=cs7eEE4t';
  const [p]=A.newItems(now);
  assert.equal(p.id,'salgrouter');
  assert.equal(p.newListing.accountPath,url);
  assert.equal(A.isNew(p,now-864e5),false);
  assert.ok(A.matches(p,'smartrouter-50'));
  assert.ok(A.sections.find(s=>s.key==='conditional').items.includes(p));
  const card=V.cardMarkup(p,'new');
  assert.ok(card.includes('src="assets/salgrouter.svg"'));
  assert.ok(card.includes('href="'+url+'"'));
  V.openProvider(p.id);
  assert.ok(h.get('.prov-act').innerHTML.includes('href="'+url+'"'));
  assert.match(h.get('.prov-facts').innerHTML,/X-Salgrouter-Model/);
  assert.match(h.get('[data-prov-modal-credit]').textContent,/paid model/);
});

test('ordinary New entries require dated Checked evidence and have no automatic expiry', () => {
  const A=harness().context.window.Adapters;
  const now=Date.parse('2026-11-16T08:00:00Z');
  const fixture={id:'fixture',name:'Fixture',status:'live',addedAt:'2026-11-03',check:{level:'checked',siteLive:true,signupExists:true,termsDocumented:true,terms:'Documented offer',sources:['https://example.com/terms'],checkedAt:'2026-11-16T00:00:00Z'}};
  assert.equal(A.isNew(fixture,now),true);
  assert.equal(A.isNew(fixture,now+365*864e5),true);
  assert.equal(A.isNew({...fixture,addedAt:'invalid'},now),false);
  const upcoming={...fixture,addedAt:'2026-11-17'};
  assert.equal(A.isNew(upcoming,Date.parse('2026-11-16T15:59:59Z')),false);
  assert.equal(A.isNew(upcoming,Date.parse('2026-11-16T16:00:00Z')),true);
  for(const field of ['siteLive','signupExists','termsDocumented']) assert.equal(A.isNew({...fixture,check:{...fixture.check,[field]:false}},now),false,field);
  assert.equal(A.isNew({...fixture,check:{...fixture.check,checkedAt:'invalid'}},now),false);
  assert.equal(A.isNew({...fixture,check:{...fixture.check,checkedAt:'2026-11-17T00:00:00Z'}},now),false);
  assert.equal(A.isNew({...fixture,status:'review'},now),false);
  assert.ok(A.newItems(now).length<=5);
  assert.deepEqual(Array.from(A.newItems(now).slice(0,5),p=>p.id),['byesu','truesota','tokeness','qoder','zurelay']);
  const older={...fixture,id:'older',addedAt:'2020-01-01'};
  const records=harness([older,fixture]).context.window.Adapters;
  assert.deepEqual(Array.from(records.newItems(now),p=>p.id),['fixture','older']);
});

test('New keeps the approved order past day 15 and identifies research listings', () => {
  const now=DEC15_RELEASE_TIME,h=harness(null,{now}),A=h.context.window.Adapters;
  assert.deepEqual(Array.from(A.newItems(RELEASE_TIME).slice(0,5),p=>p.id),PREVIOUS_NEW_PROVIDERS);
  for (const days of [0]) {
    assert.deepEqual(Array.from(A.newItems(now+days*864e5).slice(0,11),p=>p.id),ROUTIX_NEW_PROVIDERS);
    assert.equal(A.newItems(now+days*864e5).length,11);
  }
  for (const days of [15,60]) {
    assert.deepEqual(Array.from(A.newItems(now+days*864e5),p=>p.id),CURRENT_NEW_PROVIDERS);
    assert.equal(A.newItems(now+days*864e5).length,25);
  }
  const beforeTurbo=Date.parse('2026-12-09T07:03:27Z');
  assert.equal(A.newItems(beforeTurbo).some(p=>['turborouter','omniai'].includes(p.id)),false);
  assert.deepEqual(Array.from(A.newItems(FUJCLOUD_RELEASE_TIME).slice(0,5),p=>p.id),['fujcloud','omniai','turborouter','aetherai','byesu']);
  assert.equal(A.isNew(A.providers.find(p=>p.id==='xingchiapi'),now),false);
  const p=A.providers.find(p=>p.id==='freegg');
  assert.equal(p.addedAt,'2026-11-14');assert.equal(A.checked(p),false);assert.equal(A.isNew(p,now),true);
  assert.equal(A.isNew(p,now+60*864e5),true);
  assert.equal(A.isNew({...p,newListing:{...p.newListing,accountPath:''}},now),false);
  assert.equal(A.isNew({...p,newListing:{...p.newListing,checkedAt:'invalid'}},now),false);
  assert.equal(A.isNew({...p,newListing:{...p.newListing,checkedAt:new Date(now+1000).toISOString()}},now),false);
  assert.equal(A.isNew({...p,status:'off'},now),false);
  assert.equal(A.isNew({...p,id:'unapproved',recentListing:false},now),false);
  const card=h.context.window.Views.cardMarkup(p,'new');
  assert.doesNotMatch(card,/>NEW<|>NEW<\/span>/);assert.doesNotMatch(card,/>Checked</);
  assert.match(card,/Free allowance unconfirmed/);assert.match(card,/Not tested for inference/);
  assert.equal(A.providers.find(p=>p.id==='aetherai').models.length,8);
  const listed = [
    ['turborouter', 'https://turborouter.us.ci/sign-up?aff=WI6wEUldnOO3BwgkNO5akY4l', 'assets/turborouter-logo.svg'],
    ['omniai', 'https://sub.omniai.cc/register?aff=cf09c5d384f2', 'assets/omniai-logo-160.webp']
  ];
  for (const [id, signup, logo] of listed) {
    const p=A.providers.find(provider=>provider.id===id);
    assert.equal(p.url,signup);
    assert.equal(p.logo,logo);
    assert.ok(fs.statSync(path.join(root,logo)).size > 0);
    assert.ok(A.matches(p,p.name));
    const card=h.context.window.Views.cardMarkup(p,'new');
    assert.ok(card.includes('href="'+signup+'"'));
    assert.match(card,/>Referral</);
    assert.match(card,/Not tested for inference/);
    assert.doesNotMatch(card,/>Checked</);
  }
  h.context.window.Views.openProvider('turborouter');
  assert.match(h.get('[data-prov-modal-credit]').textContent,/Model Plaza/);
  assert.match(h.get('.prov-facts').innerHTML,/https:\/\/turborouter\.us\.ci\/v1/);
  h.context.window.Views.openProvider('omniai');
  assert.match(h.get('[data-prov-modal-blurb]').textContent,/session persistence/);
  assert.match(h.get('[data-prov-modal-credit]').textContent,/\$1,000 in Astra & Sol credits, plus \$288 in daily rewards/);
  assert.equal(h.get('[data-prov-modal-credit]').hidden,true);
  assert.match(h.get('[data-prov-promotion]').innerHTML,/\$1,000[\s\S]*Astra &amp; Sol credits[\s\S]*\$288[\s\S]*Daily rewards/);
  assert.match(h.context.window.Views.cardMarkup(A.providers.find(p=>p.id==='omniai')),/omniai-credit-offer/);
  h.context.window.Views.openProvider('venice');
  assert.equal(h.get('[data-prov-promotion]').hidden,true);
  assert.equal(h.get('[data-prov-promotion]').innerHTML,'');
});

test('12ZX and Adaption appear in Recently Added with their supplied signup links and logos', () => {
  const h=harness(null,{now:DEC17_RELEASE_TIME}), {Adapters:A,Views:V}=h.context.window;
  const items=A.newItems(DEC17_RELEASE_TIME), expected={
    '12zx':{url:'https://api.12zx.net/register?ref=X8PXM4N7',logo:'assets/12zx-logo.jpg'},
    adaptionlabs:{url:'https://adaptionlabs.ai/app/auth/referral?ref=21df501add23a05a1fa2ba48',logo:'assets/adaptionlabs.ico'}
  };
  assert.deepEqual(Array.from(items.slice(0,3),p=>p.id),['12zx','adaptionlabs','venice']);
  for (const [id,details] of Object.entries(expected)) {
    const p=A.providers.find(item=>item.id===id);
    assert.ok(p);assert.equal(p.url,details.url);assert.equal(p.logo,details.logo);
    assert.equal(p.newListing.accountPath,details.url);assert.deepEqual(Array.from(p.newListing.sources),[details.url]);
    assert.ok(fs.existsSync(path.join(root,details.logo)));
    const card=h.context.window.Views.cardMarkup(p,'new');
    assert.ok(card.includes('href="'+details.url+'"'));
    assert.doesNotMatch(card,/View Documentation|Use its official website/);
    V.openProvider(id);
    for (const markup of [h.get('.prov-act').innerHTML,h.get('[data-prov-evidence]').innerHTML]) {
      assert.deepEqual([...markup.matchAll(/href="([^"]+)"/g)].map(match=>match[1]),[details.url]);
    }
    V.closeModal();
  }
  const adaption=A.providers.find(item=>item.id==='adaptionlabs');
  assert.ok(adaption.offer.includes('0% performance placeholders') && adaption.offer.includes('unverified'));
  assert.equal(h.get('[data-new-label]').textContent,'Recently Added (13)');
});

test('Sub2API appears first in Recently Added with its supplied signup link and shared XingChiAPI logo', () => {
  const now=SUB2API_RELEASE_TIME,h=harness(null,{now}),{Adapters:A,Views:V}=h.context.window;
  const provider=A.providers.find(p=>p.id==='sub2api'),url='https://api.ai868.top/register?aff=9VDLQD3GS7SA';
  assert.ok(provider);
  assert.equal(A.newItems(now)[0],provider);
  assert.equal(provider.url,url);
  assert.equal(provider.logo,A.providers.find(p=>p.id==='xingchiapi').logo);
  assert.equal(provider.softwareNote,'Same software: XingChiAPI');
  assert.equal(provider.addedAt,'2026-12-18');
  assert.equal(A.checked(provider),false);
  assert.equal(provider.newListing.accountPath,url);
  assert.deepEqual(Array.from(provider.newListing.sources),[url]);
  assert.deepEqual(Array.from(provider.models),['Claude','GPT','Gemini','Antigravity']);
  assert.ok(fs.existsSync(path.join(root,provider.logo)));
  const card=V.cardMarkup(provider,'new');
  assert.ok(card.includes('href="'+url+'"'));
  V.openProvider(provider.id);
  const allMarkup=card+h.get('[data-prov-overview]').innerHTML+h.get('.prov-act').innerHTML+h.get('[data-prov-evidence]').innerHTML;
  assert.deepEqual([...allMarkup.matchAll(/href="([^"]+)"/g)].map(match=>match[1]),[url,url,url]);
  assert.equal(h.get('[data-new-label]').textContent,'Recently Added (14)');
});

test('LinuxCache is listed as an unverified gateway with only its supplied signup link and GoRouter icon', () => {
  const now=Date.parse('2026-12-22T12:00:00Z'),h=harness(null,{now}),{Adapters:A,Views:V}=h.context.window;
  const provider=A.providers.find(item=>item.id==='linuxcache'),url='https://api.linuxcache.bond/sign-up?aff=QCCa';
  assert.ok(provider);
  assert.equal(provider.url,url);assert.equal(provider.logo,A.providers.find(item=>item.id==='gorouter').logo);
  assert.equal(provider.addedAt,'2026-12-22');assert.equal(provider.status,'review');
  assert.deepEqual(Array.from(provider.models),['OpenAI','Claude','Gemini','DeepSeek','Qwen','Llama']);
  assert.equal(provider.newListing.accountPath,url);assert.deepEqual(Array.from(provider.newListing.sources),[url]);
  assert.equal(A.newItems(now).slice(0,3).map(item=>item.id).join(','),'a6api,linuxcache,tokenfuture');
  assert.ok(fs.existsSync(path.join(root,provider.logo)));
  const card=V.cardMarkup(provider,'new');
  assert.match(card,/LinuxCache/);assert.ok(card.includes('href="'+url+'"'));
  assert.match(card,/Needs review/);assert.doesNotMatch(card,/gateway-card|jarvis-highlight-card/);
  assert.ok(source('css/directory.css').includes('.api-card:hover,.api-card:focus-within{border-color:var(--accent);transform:translateY(-3px)'));
  V.openProvider(provider.id);
  const content=card+h.get('[data-prov-overview]').innerHTML+h.get('.prov-act').innerHTML+h.get('[data-prov-evidence]').innerHTML;
  assert.deepEqual([...content.matchAll(/href="([^"]+)"/g)].map(match=>match[1]),[url,url,url]);
  assert.match(h.get('.prov-facts').innerHTML,/millisecond response times/);
  assert.match(provider.evidence.summary,/not been independently verified/);
  assert.doesNotMatch(content,/\b(?:\d{2,}|99\.?9)%\b|uptime|\$\d/);
});

test('Jarvis AI shows its maintenance window on the pinned card and retains its supplied referral link', () => {
  const now=JARVIS_RELEASE_TIME,h=harness(null,{now}),{Adapters:A,Views:V}=h.context.window;
  const provider=A.providers.find(p=>p.id==='jarvisai'),url='https://jarvisai.to/register?aff=NLL9L43WK4EY';
  assert.ok(provider);
  assert.equal(A.newItems(now)[0],provider);
  assert.equal(provider.url,url);
  assert.equal(provider.logo,'assets/jarvisai.png');
  assert.equal(provider.addedAt,'2026-12-20');
  assert.deepEqual(Array.from(provider.models),[]);
  assert.equal(provider.modelStatus,'maintenance');
  assert.equal(provider.modelSpotlight,'Jan 2027 · TBA');
  assert.ok(A.pins.includes(provider));
  assert.ok(A.newItems(now).includes(provider));
  assert.equal(A.checked(provider),false);
  assert.equal(provider.newListing.accountPath,url);
  assert.deepEqual(Array.from(provider.newListing.sources),[url]);
  assert.match(provider.blurb,/currently in maintenance/);
  assert.match(provider.blurb,/TBA for January 2027/);
  assert.match(provider.blurb,/Stay tuned/);
  assert.match(provider.offer,/\$2,000/);
  assert.match(provider.offer,/\$200 per invited friend/);
  assert.match(provider.offer,/not independently verified/);
  assert.ok(fs.existsSync(path.join(root,provider.logo)));
  const card=V.cardMarkup(provider,'new');
  assert.ok(card.includes('href="'+url+'"'));
  assert.doesNotMatch(card,/jarvis-live-highlight/);
  const pinnedCard=V.cardMarkup(provider,'pinned');
  assert.match(pinnedCard,/jarvis-highlight-card/);
  assert.match(pinnedCard,/jarvis-maintenance-badge[\s\S]*In maintenance/);
  assert.match(pinnedCard,/jarvis-gpt-badge[\s\S]*<code>Jan 2027 · TBA<\/code>/);
  assert.match(pinnedCard,/jarvis-card-identity[\s\S]*jarvis-display-title/);
  assert.match(pinnedCard,/Next model update TBA January 2027[\s\S]*Stay tuned/);
  assert.match(pinnedCard,/jarvis-pixel-grid/);
  assert.doesNotMatch(pinnedCard,/Referral|Daily rewards|Codex integration|Developer AI service/);
  assert.match(h.get('[data-provider-grid]').innerHTML,/data-provider-id="jarvisai" data-placement="pinned"/);
  assert.doesNotMatch(h.get('[data-provider-grid]').innerHTML,/data-provider-id="freegg" data-placement="pinned"/);
  V.openProvider(provider.id);
  assert.match(h.get('[data-prov-modal-kind]').innerHTML,/jarvis-maintenance-badge[\s\S]*In maintenance/);
  assert.match(h.get('[data-prov-modal-kind]').innerHTML,/jarvis-model-badge[\s\S]*Jan 2027 · TBA/);
  assert.match(source('css/directory.css'),/data-provider-id=\"jarvisai\"[^\n]*#b91c1c/);
  assert.ok(source('css/directory.css').includes('.prov-card[data-provider-id="jarvisai"] .prov-hero-logo{left:50%;bottom:-38px;transform:translateX(-50%)'));
  assert.ok(source('css/directory.css').includes('.prov-card[data-provider-id="jarvisai"] .prov-hero-logo{left:50%;transform:translateX(-50%);width:68px'));
  const markup=card+h.get('.prov-act').innerHTML+h.get('[data-prov-evidence]').innerHTML;
  assert.deepEqual([...markup.matchAll(/href="([^"]+)"/g)].map(match=>match[1]),[url,url,url]);
  assert.equal(h.get('[data-new-label]').textContent,'Recently Added (15)');
});

test('FujCloud appears in New with the exact referral, GoRouter icon and full provider overview', () => {
  const h = harness(null, { now: FUJCLOUD_RELEASE_TIME });
  const { Adapters: A, Views: V } = h.context.window;
  const provider = A.providers.find(p => p.id === 'fujcloud');
  const referral = 'https://ai.fujcloud.com/sign-up?aff=1WEy';
  assert.equal(provider.url, referral);
  assert.equal(provider.logo, A.providers.find(p => p.id === 'gorouter').logo);
  assert.equal(provider.signupCredit, false);
  assert.ok(A.checked(provider));
  const card = V.cardMarkup(provider, 'new');
  assert.ok(card.includes('href="' + referral + '"'));
  assert.match(card, /data-prov-open="fujcloud"/);
  assert.match(card, /Not tested for inference/);

  V.openProvider(provider.id);
  const overview = h.get('[data-prov-overview]');
  assert.equal(overview.hidden, false);
  assert.match(overview.innerHTML, /base_url="https:\/\/ai\.fujcloud\.com\/v1"/);
  assert.match(overview.innerHTML, /model="gpt-5\.6-luna"/);
  assert.match(overview.innerHTML, /Ultra[\s\S]*Pro\+[\s\S]*https:\/\/t\.me\/aifujcloud/);
  assert.ok(h.get('.prov-act').innerHTML.includes('href="' + referral + '"'));
  V.openProvider('omniai');
  assert.equal(overview.hidden, true);
  assert.equal(overview.innerHTML, '');
});

test('fresh review corrects migration, catalog restrictions, experimental warnings and disabled actions', () => {
  const h=harness(),A=h.context.window.Adapters,by=id=>A.providers.find(p=>p.id===id);
  assert.equal(by('emtf').url,'https://emtf.aipm9527.site/sign-up?aff=EAWX');
  assert.equal(by('emtf').models.length,17);assert.ok(by('emtf').evidence.sources.includes('https://emtf.aipm9527.online/'));
  assert.equal(by('freegg').url,'https://freegg.app/sign-up?aff=JkOS');
  assert.equal(by('xingchiapi').url,'https://xingchiapi.com/register?aff=UYPXP6PBYD4X');
  assert.match(by('freegg').modelsNote,/requires login/);assert.doesNotMatch(by('freegg').blurb,/empty/);
  assert.match(by('freemodel').offer,/zero five-hour and weekly/);
  assert.equal(by('fxqidian').models.length,18);assert.match(by('fxqidian').statusNote,/closure notice/);
  assert.match(by('geminiapi').statusNote,/experimental and unfinished/);
  assert.equal(by('budsai').status,'off');assert.match(h.context.window.Views.cardMarkup(by('budsai')),/aria-disabled="true"/);
  h.context.window.Views.openProvider('xingchiapi');
  const xing=by('xingchiapi');
  assert.deepEqual(Array.from(xing.models),['Claude','GPT','Gemini','Antigravity']);
  assert.match(h.get('.prov-facts').innerHTML,/POST request to \/v1\/messages/);
  assert.equal(h.get('[data-prov-modal-credit]').textContent,'Get 300 daily bonus API credits. Subscribe to XingChiAPI and get $1,000 in bonus API credits.');
  assert.equal(h.get('[data-prov-modal-notice]').hidden,true);
  assert.match(xing.evidence.checkedAt,/^2026-12-15/);
  assert.equal(A.quickMatch(xing,'credits'),false);
  const card=h.context.window.Views.cardMarkup(xing,'pinned');
  assert.match(card,/\$1,000/);
  assert.match(card,/when you subscribe/i);
  assert.match(card,/300[\s\S]*daily bonus API credits/);
  assert.doesNotMatch(card,/reported|may qualify|eligibility|unconfirmed/i);
  assert.doesNotMatch(card,/>Free credits</);
  assert.match(by('freegg').evidence.checkedAt,/^2026-12-16/);
  assert.deepEqual(Array.from(by('freegg').models),['gpt-6.1-sol']);
  assert.match(by('freegg').blurb,/unified AI API gateway and admin dashboard/);
  for(const id of ['aetherai','emtf','freemodel','geminiapi','fxqidian','budsai'])assert.match(by(id).evidence.checkedAt,/^2026-11-17/);
});

test('provider dialogs show shared descriptions once and preserve distinct offers and warnings', () => {
  const h=harness(), V=h.context.window.Views, A=h.context.window.Adapters;
  V.openProvider('marsai');
  assert.match(h.get('[data-prov-modal-blurb]').textContent,/Mars CLI/);
  assert.match(h.get('[data-prov-modal-credit]').textContent,/5M credits after Discord and Telegram/);
  assert.equal(h.get('[data-prov-modal-credit]').hidden,false);
  V.openProvider('zcode');
  assert.equal(h.get('[data-prov-modal-credit]').hidden,true);
  V.openProvider('kktoken');
  assert.equal(h.get('[data-prov-modal-credit]').hidden,true);
  assert.equal(h.get('[data-prov-modal-notice]').hidden,true);
  assert.equal(h.get('[data-prov-modal-blurb]').classList.contains('prov-notice'),true);
  const fixture={...A.providers.find(p=>p.id==='marsai'),id:'modal-fixture',blurb:'Gateway description',offer:'Separate signup offer',statusNote:'Account approval required'};
  A.providers.push(fixture);V.openProvider(fixture.id);
  assert.equal(h.get('[data-prov-modal-credit]').hidden,false);
  assert.equal(h.get('[data-prov-modal-credit]').textContent,'Separate signup offer');
  assert.equal(h.get('[data-prov-modal-notice]').hidden,false);
  assert.equal(h.get('[data-prov-modal-notice]').textContent,'Account approval required');
  assert.equal(h.get('[data-prov-modal-blurb]').classList.contains('prov-notice'),false);
  fixture.offer='  Gateway   description  ';V.openProvider(fixture.id);
  assert.equal(h.get('[data-prov-modal-credit]').hidden,true);
  fixture.offer=fixture.statusNote;V.openProvider(fixture.id);
  assert.equal(h.get('[data-prov-modal-credit]').hidden,true);
  assert.equal(h.get('[data-prov-modal-notice]').hidden,false);
});

test('Spotlight requires recent successful account and inference evidence and rotates weekly', () => {
  const now=Date.parse('2026-11-16T08:00:00Z'), A=harness().context.window.Adapters;
  const verification={accountAccess:true,inferenceSuccess:true,source:'Audit record',verifiedAt:'2026-11-16T00:00:00Z'};
  const fixture={status:'live',verification};
  assert.equal(A.verified(fixture,now),true);
  assert.equal(A.verified({...fixture,verification:{...verification,inferenceSuccess:false}},now),false);
  assert.equal(A.verified(fixture,Date.parse(verification.verifiedAt)+30*864e5),false);
  assert.equal(A.spotlight(now),null);
  assert.equal(A.weekStart(now),Date.parse('2026-11-15T16:00:00Z'));
  const items=A.sections.find(s=>s.key==='gateways').items.slice(6,8);
  items.forEach(p=>{p.verification=verification;delete p.check;});
  assert.ok(items.includes(A.spotlight(now)));
  assert.notEqual(A.spotlight(now),A.spotlight(now+7*864e5));
});

test('search reaches hidden category tails and archives, filters auto-expand, pins never reorder', () => {
  const h=harness(null,{now:Date.parse('2026-12-27T14:16:00Z')});
  h.search('XingchiAPI'); assert.ok(h.ids().includes('xingchiapi'));
  h.search('Helyx'); assert.ok(h.ids().includes('helyx'));
  assert.doesNotMatch(h.get('[data-provider-grid]').innerHTML,/id="panel-disabled" hidden/);
  h.search('');
  h.emit('click',h.target('[data-quick-filter]',{quickFilter:'install'}));
  const installed=h.get('[data-provider-grid]').innerHTML.match(/<section [^>]*id="category-installed"[\s\S]*?<\/section>/)[0];
  assert.deepEqual([...installed.matchAll(/data-provider-id="([^"]+)"/g)].map(m=>m[1]),['utim','qoder','zcode','freepi','omnirush','marsai','qronos']);
  h.emit('click',h.target('[data-quick-filter]',{quickFilter:'install'}));
  const sort=h.target('[data-sort-select]');sort.value='name';h.emit('change',sort);
  assert.deepEqual(h.ids().slice(0,7),['pixrouter','jarvisai','chatflowsai','xingchiapi','omniai','agentrouter','salgrouter']);
  h.change('status','off');h.change('status','review');
  assert.equal(Number(h.get('[data-results-count]').textContent),25);
});

test('all card and modal actions retain exact destinations; archived actions are disabled', () => {
  const h=harness(),A=h.context.window.Adapters;
  for(const p of A.providers) {
    const card=h.context.window.Views.cardMarkup(p);
    h.context.window.Views.openProvider(p.id);
    const actions=h.get('.prov-act').innerHTML;
    assert.doesNotMatch(card,/>Details</);
    assert.equal((card.match(/data-prov-open=/g)||[]).length,1);
    const docs=A.docsUrl(p);
    if(docs && !/setup\.html/i.test(docs)) assert.ok(actions.includes('href="'+A.esc(docs)+'"'),p.id+' docs');
    else assert.doesNotMatch(actions,/View Documentation|href="[^\"]*setup\.html/,p.id+' retired docs');
    if(p.status==='off'||!p.url) {
      assert.doesNotMatch(card,/href=/);
      assert.match(actions,/aria-disabled="true"/);
      assert.doesNotMatch(actions,/class="prov-signin"/);
    } else {
      assert.equal((card.match(/href=/g)||[]).length,1);
      assert.match(card,/>Get Started</);
      assert.ok(card.includes('href="'+A.esc(p.url)+'"'),p.id+' card');
      assert.ok(actions.includes('href="'+A.esc(p.url)+'"'),p.id+' modal');
      assert.match(actions,/data-track-provider=/);
    }
    h.context.window.Views.closeModal();
  }
});

test('retired setup guides never appear as homepage or provider documentation actions', () => {
  assert.doesNotMatch(source('index.html'),/href="setup\.html|Setup guides|Explore setup guides/);
  const cases=[null,'setup.html','setup.html#artbloom','./setup.html#client','https://example.com/setup.html','javascript:alert(1)','https://example.com/docs'];
  for(const docsUrl of cases) {
    const p={id:'docs-fixture',name:'Docs fixture',status:'live',url:'https://example.com/signup',docsUrl,directorySection:'Signup credits'};
    const h=harness([p]);h.context.window.Views.openProvider(p.id);
    const actions=h.get('.prov-act').innerHTML;
    assert.doesNotMatch(actions,/href="[^\"]*setup\.html|javascript:/);
    assert.equal(actions.includes('View Documentation'),docsUrl==='https://example.com/docs');
    assert.equal(h.get('[data-prov-docs-note]').hidden,docsUrl==='https://example.com/docs');
    assert.ok(actions.includes('href="https://example.com/signup"'));
  }
});

test('all seven installed tools are visible before filtering and both CLI cards keep their signup links', () => {
  const h=harness(), html=h.get('[data-provider-grid]').innerHTML;
  const section=html.match(/<section [^>]*id="category-installed"[\s\S]*?<\/section>/)[0];
  assert.equal((section.match(/data-provider-id=/g)||[]).length,7);
  assert.doesNotMatch(section,/Show all/);
  for(const [id,url] of [['marsai','https://marsai.click/ref=32E2A526C7'],['qronos','https://qronos.me/sign-up?aff=56dx']]) {
    assert.ok(section.includes('data-provider-id="'+id+'"'));
    assert.ok(section.includes('data-track-action="install" href="'+url+'"'));
    h.search(id+' CLI');
    assert.deepEqual(h.ids(),[id]);
  }
});

test('Venice remains in the weekly browser with a free app and a paid API', () => {
  const h=harness(null,{now:DEC15_RELEASE_TIME}), {Adapters:A,Views:V}=h.context.window;
  const p=A.newItems(DEC15_RELEASE_TIME).find(p=>p.id==='venice');
  assert.equal(p.id,'venice');
  assert.equal(p.url,'https://venice.ai/chat?ref=Nb9AOZ');
  assert.ok(fs.statSync(path.join(root,p.logo)).size>0);
  assert.equal(A.quickMatch(p,'credits'),false);
  assert.ok(A.matches(p,'Venice AI'));
  assert.match(V.cardMarkup(p,'new'),/>NEW</);
  V.openProvider(p.id);
  assert.ok(h.get('.prov-act').innerHTML.includes(p.url));
  assert.match(h.get('[data-prov-overview]').innerHTML,/Minds/);
  assert.match(h.get('[data-prov-modal-credit]').textContent,/paid credits/);
  V.closeModal();
  const markup=h.get('[data-provider-grid]').innerHTML;
  const items=A.newItems(DEC15_RELEASE_TIME),recent=items.filter(p=>A.addedTime(p)>=A.weekStart(DEC15_RELEASE_TIME));
  assert.ok(markup.includes('This week <span>'+recent.length));
  assert.ok(markup.includes('Earlier <span>'+(items.length-recent.length)));
  h.emit('click',h.target('[data-arrival-step]',{arrivalStep:'-1'}));
  assert.ok(h.get('#arrival-preview').innerHTML.includes('data-provider-id="'+items.at(-1).id+'"'));
  assert.doesNotMatch(h.get('#arrival-preview').innerHTML,/>NEW</);
  h.emit('click',h.target('[data-arrival-step]',{arrivalStep:'1'}));
  assert.ok(h.get('#arrival-preview').innerHTML.includes('data-provider-id="'+items[0].id+'"'));
  h.search('Venice');
  assert.doesNotMatch(h.get('[data-provider-grid]').innerHTML,/data-arrival-step/);
  h.search('PixRouter');
  assert.equal(h.get('[data-new-jump]').hidden,true);
});

test('Install needed follows New directly', () => {
  const records=harness().context.window.PROVIDERS;
  const installed=records.filter(p=>p.installNeeded).map(p=>({...p,check:undefined}));
  const fresh={id:'fresh-fixture',name:'Fresh fixture',status:'live',addedAt:'2026-12-09',directorySection:'Signup credits',check:{level:'checked',siteLive:true,signupExists:true,termsDocumented:true,terms:'Documented',sources:['https://example.com/terms'],checkedAt:new Date(RELEASE_TIME).toISOString()}};
  const h=harness([...installed,fresh],{now:RELEASE_TIME});
  let markup=h.get('[data-provider-grid]').innerHTML;
  assert.match(markup,/<\/section><section class="directory-section" id="category-installed"/);
  assert.ok(markup.indexOf('id="new-title"')<markup.indexOf('id="category-installed"'));
  assert.ok(markup.indexOf('id="category-installed"')<markup.indexOf('data-category-nav'));
  fresh.status='off';h.context.window.Views.renderGrid();
  markup=h.get('[data-provider-grid]').innerHTML;
  assert.doesNotMatch(markup,/id="new-title"/);
  assert.ok(markup.startsWith('<section class="directory-section" id="category-installed"'));
  h.search('Fresh fixture');markup=h.get('[data-provider-grid]').innerHTML;
  assert.doesNotMatch(markup,/id="category-installed"/);
  assert.ok(markup.startsWith('<nav class="category-nav"'));
});

test('recent tile selection and keyboard movement keep the newest card; title restores modal focus', () => {
  const h=harness(null,{now:DEC15_RELEASE_TIME});
  const first=h.context.window.Adapters.newItems(DEC15_RELEASE_TIME)[0].id;
  let row=h.get('[data-arrival="'+first+'"]');row.dataset.arrival=first;row.selector='[data-arrival]';
  h.emit('keydown',row,{key:'ArrowUp'});
  const last=h.context.window.Adapters.newItems(DEC15_RELEASE_TIME).at(-1).id;
  assert.ok(h.get('#arrival-preview').innerHTML.includes('data-provider-id="'+last+'"'));
  assert.equal(h.document.activeElement.dataset.arrival,last);
  h.emit('keydown',row,{key:'Home'});
  assert.equal(h.document.activeElement.dataset.arrival,first);
  h.get('.arrival-index').rect={top:300,bottom:900};
  h.get('#arrival-preview').rect={top:0,bottom:250};
  h.emit('click',row);
  assert.equal(h.get('[data-prov-modal]').hidden,true);
  const details=h.target('[data-prov-open]',{provOpen:'venice'});details.focus();
  h.emit('click',details);
  assert.equal(h.get('[data-prov-modal]').hidden,false);
  assert.equal(h.get('[data-prov-modal-name]').textContent,'Venice');
  h.emit('keydown',h.get('[data-prov-close]'),{key:'Escape'});
  assert.equal(h.document.activeElement,details);
});

test('provider motion follows pointer selection, cancels previous transitions and honors keyboard/reduced motion', () => {
  const h=harness(null,{now:DEC15_RELEASE_TIME,reducedMotion:false});
  const next=h.target('[data-arrival-step]',{arrivalStep:'1'});
  h.emit('click',next,{detail:1});
  assert.equal(h.animations.length,1);
  assert.equal(h.animations[0].timing.duration,220);
  h.emit('click',next,{detail:1});
  assert.equal(h.animations.length,2);
  assert.equal(h.animations[0].canceled,true);
  h.emit('keydown',next,{key:'ArrowRight'});
  assert.equal(h.animations.length,2);
  assert.equal(h.animations[1].canceled,true);
  const reduced=harness(null,{now:DEC15_RELEASE_TIME,reducedMotion:true});
  reduced.emit('click',reduced.target('[data-arrival-step]',{arrivalStep:'1'}),{detail:1});
  assert.equal(reduced.animations.length,0);
  assert.equal(reduced.context.window.Views.state.arrival.selectedId,h.context.window.Adapters.newItems(DEC15_RELEASE_TIME)[1].id);
});

test('Recently Added keeps its dated picks and no bookmark controls', () => {
  const h=harness(null,{now:DEC15_RELEASE_TIME}),A=h.context.window.Adapters;
  const markup=h.get('[data-provider-grid]').innerHTML;
  const rows=[...markup.matchAll(/data-arrival="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(rows.length,11);
  assert.equal(new Set(rows).size,rows.length);
  assert.deepEqual(rows,ROUTIX_NEW_PROVIDERS);
  assert.ok(!rows.includes('flushai'));
  assert.doesNotMatch(markup,/data-bookmark|data-saved-only|data-saved-count/);
  const featured=h.context.window.Views.cardMarkup(A.providers.find(p=>p.id==='venice'),'new');
  const actions=featured.match(/<div class="api-actions">([\s\S]*?)<\/div>/)[1];
  assert.equal((actions.match(/<a /g)||[]).length,1);
  assert.doesNotMatch(actions,/Details|<button/);
  assert.match(actions,/>Get Started/);
  assert.match(markup,/Recently Added/);
  assert.doesNotMatch(markup,/New this week|Recent additions/);
  assert.equal(h.get('[data-new-label]').textContent,'Recently Added (11)');
  assert.match(markup,/data-arrival-scroll="week" role="region" aria-labelledby="arrival-week-title" tabindex="0"/);
  assert.match(markup,/data-arrival-scroll="earlier" role="region" aria-labelledby="arrival-earlier-title" tabindex="0"/);
  const weekLater=harness(null,{now:DEC15_RELEASE_TIME+7*864e5});
  assert.match(weekLater.get('[data-provider-grid]').innerHTML,/This week <span>4/);
  assert.match(weekLater.get('[data-provider-grid]').innerHTML,/data-arrival="anytoken"/);
  assert.match(weekLater.get('[data-provider-grid]').innerHTML,/Earlier <span>15/);
});

test('initial rendering finishes loading with providers and genuine no-results clears back to populated data', () => {
  const h=harness(null,{fresh:true,now:DEC15_RELEASE_TIME});
  assert.equal(h.context.window.Views.ready,true);
  assert.equal(h.get('[data-directory-loading]').hidden,true);
  assert.equal(h.get('[data-directory-error]').hidden,true);
  assert.equal(h.get('[data-provider-grid]').attributes['aria-busy'],'false');
  assert.equal(h.get('[data-search-empty]').hidden,true);
  assert.equal(h.get('[data-results-count]').textContent,96);
  assert.ok(h.ids().length>0);
  h.emit('click',h.target('[data-community-close]'));
  h.search('no-provider-with-this-name-xyz');
  assert.equal(h.get('[data-search-empty]').hidden,false);
  h.emit('click',h.target('[data-reset-all]'));
  assert.equal(h.get('[data-search-empty]').hidden,true);
  assert.equal(h.get('[data-results-count]').textContent,96);
  assert.equal(h.context.window.Views.state.arrival.selectedId,'venice');
});

test('missing provider data reports a load failure and optional icon failures do not stop rendering', () => {
  const missing=harness([],{now:DEC15_RELEASE_TIME});
  assert.equal(missing.context.window.Views,undefined);
  assert.equal(missing.get('[data-directory-error]').hidden,false);
  assert.equal(missing.get('[data-directory-loading]').hidden,true);
  assert.equal(missing.get('[data-search-empty]').hidden,true);
  const h=harness(null,{now:DEC15_RELEASE_TIME,iconFailure:true,initialSearch:'Venice'});
  assert.equal(h.context.window.Views.ready,true);
  assert.equal(h.context.window.Views.state.query,'Venice');
  assert.deepEqual(h.ids(),['venice']);
  h.get('[data-search-input]').value='';h.windowEvents.pageshow();
  assert.equal(h.context.window.Views.state.query,'');
  assert.equal(h.get('[data-results-count]').textContent,96);
});

test('ArtBloom and HCNsec remain searchable only in Disabled with no signup links', () => {
  const h=harness(), {Adapters:A, Views:V}=h.context.window;
  for(const id of ['artbloom','hcnsec']) {
    const p=A.providers.find(record=>record.id===id);
    assert.equal(p.status,'off');
    assert.equal(p.directorySection,'Disabled');
    assert.equal(A.isNew(p),false);
    h.search(p.name);
    assert.deepEqual(h.ids(),[id]);
    V.openProvider(id);
    assert.doesNotMatch(h.get('.prov-act').innerHTML,/href=/);
    assert.ok(!h.get('[data-prov-evidence]').innerHTML.includes(p.url));
    V.closeModal();
  }
});

test('December 15 listings use the supplied logos and only their referral links', () => {
  const h=harness(null,{now:DEC15_RELEASE_TIME}), {Adapters:A, Views:V}=h.context.window;
  const grid=h.get('[data-provider-grid]').innerHTML;
  assert.match(grid,/data-provider-id="xingchiapi" data-placement="pinned"/);
  assert.doesNotMatch(grid,/data-provider-id="xingchiapi" data-placement="new"/);
  const listings=[
    ['patchbay','Patchbay','assets/patchbay-logo.svg','https://patchbay.cv/signup?ref=EL4B7phWlE'],
    ['openminds','OpenMinds 公益站','assets/openminds-logo.png','https://openminds.one/register?aff=2K3BHFSZB5H3'],
    ['windflow','WindFlow API','assets/windflow-logo.svg','https://boongle-ai.bond/register?aff=ACY4WC67QHL2']
  ];
  for(const [id,name,logo,signup] of listings) {
    const p=A.providers.find(record=>record.id===id);
    assert.equal(p.name,name);
    assert.equal(p.logo,logo);
    assert.ok(fs.statSync(path.join(root,logo)).size>0);
    assert.equal(p.signupCredit,false);
    const card=V.cardMarkup(p,'new');
    assert.match(card,/>Referral</);
    assert.doesNotMatch(card,/>Checked</);
    V.openProvider(id);
    for(const html of [card,h.get('.prov-act').innerHTML]) {
      assert.deepEqual([...html.matchAll(/href="([^"]+)"/g)].map(m=>m[1]),[signup]);
    }
    V.closeModal();
  }
});

test('Nous opens from the card body and only links to the supplied invitation', () => {
  const h=harness(null,{now:NOUS_RELEASE_TIME}), {Adapters:A, Views:V}=h.context.window;
  const p=A.newItems(NOUS_RELEASE_TIME).find(p=>p.id==='nous'), invite='https://nousai.site/r/zx3gjuer';
  assert.equal(p.id,'nous');
  assert.equal(p.logo,'assets/nousai.ico');
  assert.ok(fs.statSync(path.join(root,p.logo)).size>0);
  assert.ok(A.checked(p));
  assert.equal(p.url,invite);
  h.emit('click',h.target('.api-card',{providerId:p.id,placement:'new'}));
  assert.equal(h.get('[data-prov-modal]').hidden,false);
  assert.equal(h.get('[data-prov-modal-name]').textContent,'Nous');
  const overview=h.get('[data-prov-overview]').innerHTML;
  assert.ok(overview.includes('base_url="https://nousai.site/api/v1"'));
  const markup=V.cardMarkup(p,'new')+overview+h.get('.prov-act').innerHTML+h.get('[data-prov-evidence]').innerHTML;
  const links=[...markup.matchAll(/href="([^"]+)"/g)].map(m=>m[1]);
  assert.ok(links.length>=2 && links.every(url=>url===invite));
});

test('CSS parses and dynamic category controls expose native navigation and disclosure semantics', () => {
  const postcss=require('postcss');postcss.parse(source('css/directory.css'));postcss.parse(source('css/style.css'));postcss.parse(source('css/gateway-promotion.css'));
  const h=harness(null,{now:RELEASE_TIME+30*864e5}),markup=h.get('[data-provider-grid]').innerHTML;
  const order=[...markup.matchAll(/data-arrival="([^"]+)"/g)].map(match=>match[1]);
  assert.deepEqual(order.slice(0,CURRENT_NEW_PROVIDERS.length),CURRENT_NEW_PROVIDERS);
  assert.equal(order.length,h.context.window.Adapters.newItems(RELEASE_TIME+30*864e5).length);
  assert.doesNotMatch(markup,/shown for 14 days|added within 14 days/);
  assert.match(markup,/aria-label="Provider categories"/);
  assert.match(markup,/href="#category-installed"/);
  assert.match(markup,/aria-expanded="false" aria-controls="panel-disabled"/);
  assert.match(markup,/Recently Added/);
  assert.match(markup,/aria-controls="arrival-preview" aria-pressed="true"/);
  assert.match(markup,/aria-label="Next provider"/);
  assert.match(source('setup.html'),/npm install -g @emend-ai\/utim/);
  assert.match(source('setup.html'),/npx free-pi-cli@latest/);
  assert.doesNotMatch(source('setup.html'),/New accounts receive free API credits automatically/);
});

test('anonymous analytics allowlists properties and respects privacy preferences', () => {
  const h=harness(),sent=[];
  h.context.location.origin='https://example.com';
  h.context.fetch=(url,options)=>{sent.push({url,...options});return Promise.resolve();};
  vm.runInContext(source('js/analytics.js'),h.context);
  const track=h.context.window.DirectoryAnalytics.track;
  h.context.window.DIRECTORY_ANALYTICS={endpoint:''};
  track('provider_click',{providerId:'aetherai',action:'signup',placement:'new'});assert.equal(sent.length,0);
  h.context.window.DIRECTORY_ANALYTICS={endpoint:'/api/events'};
  track('provider_click',{providerId:'aetherai',action:'signup',placement:'new',url:'secret',query:'secret',referral:'secret'});
  assert.equal(sent.length,1);
  assert.equal(sent[0].credentials,'omit');assert.equal(sent[0].referrerPolicy,'no-referrer');
  assert.equal(JSON.parse(sent[0].body).properties.orderVersion,'2026-12-27-v19');
  assert.deepEqual(Object.keys(JSON.parse(sent[0].body).properties).sort(),['action','category','orderVersion','placement','providerId']);
  assert.doesNotMatch(sent[0].body,/secret|XfVv/);
  h.context.navigator.doNotTrack='1';track('filter_toggle',{key:'install',active:true});assert.equal(sent.length,1);
});

test('fresh visit leaves the directory interactive until the community notice is requested', () => {
  const h = harness(null, { fresh: true });
  assert.doesNotMatch(source('index.html'), /data-larper-modal|data-launch-card|where land meets chance/i);
  assert.equal(h.get('[data-community-modal]').hidden, true);
  assert.equal(h.document.body.classList.contains('modal-open'), false);
  assert.equal(h.get('[data-directory-shell]').inert, false);
  h.emit('click', h.get('[data-community-open]'));
  assert.equal(h.get('[data-community-modal]').hidden, false);
  assert.equal(h.get('[data-community-open]').hidden, false);
  assert.equal(h.document.activeElement, h.get('[data-community-title]'));
  assert.equal(h.get('[data-directory-shell]').inert, true);
  assert.equal(h.get('.skip-link').inert, true);
  assert.equal(h.document.body.classList.contains('modal-open'), true);
  assert.equal(h.context.window.Adapters.canonical.length,96); assert.ok(h.ids().includes('pixrouter'));
  assert.equal(h.storage.has(NOTICE_KEY), false);
  h.emit('click', h.target('[data-prov-open]', { provOpen: 'museai' }));
  assert.equal(h.get('[data-prov-modal]').hidden, true);
  h.emit('click', h.get('[data-community-panel]'));
  assert.equal(h.get('[data-community-modal]').hidden, false);
});

test('each intentional exit persists its own disposition and suppresses reload popup', () => {
  for (const [selector, disposition, key] of [
    ['[data-community-acknowledge]', 'acknowledged'],
    ['[data-community-close]', 'dismissed'],
    ['[data-community-modal]', 'dismissed'],
    ['[data-community-title]', 'dismissed', 'Escape']
  ]) {
    const h = harness(null, { fresh: true });
    const opener = h.get('[data-community-open]');
    h.emit('click', opener);
    h.emit(key ? 'keydown' : 'click', h.get(selector), key ? { key } : {});
    assert.equal(h.storage.get(NOTICE_KEY), noticeRecord(disposition), selector);
    assert.equal(h.get('[data-community-modal]').hidden, true);
    assert.equal(h.document.activeElement, opener);
    assert.equal(h.get('[data-directory-shell]').inert, false);
    assert.equal(h.get('.skip-link').inert, false);
    assert.equal(h.document.body.classList.contains('modal-open'), false);
    const reloaded = harness(null, { storage: h.storage, session: h.session });
    assert.equal(reloaded.get('[data-community-modal]').hidden, true, selector);
  }
});

test('invalid preferences leave the directory open and recover on manual dismissal', () => {
  for (const raw of [noticeRecord('acknowledged'), noticeRecord('dismissed')]) {
    assert.equal(harness(null, { storage: new Map([[NOTICE_KEY, raw]]) }).get('[data-community-modal]').hidden, true);
  }
  for (const raw of ['broken-json', 'null', '{}', JSON.stringify({ version: 'old', disposition: 'acknowledged' }),
    JSON.stringify({ version: '2026-11-v1', disposition: 'unexpected' })]) {
    const h = harness(null, { storage: new Map([[NOTICE_KEY, raw]]) });
    assert.equal(h.get('[data-community-modal]').hidden, true, raw);
    h.context.window.Views.openNotice();
    assert.equal(h.get('[data-community-modal]').hidden, false, raw);
    h.emit('click', h.get('[data-community-close]'));
    assert.equal(h.storage.get(NOTICE_KEY), noticeRecord('dismissed'));
  }
});

test('manual reopen from either trigger restores focus, resets reading position and preserves acknowledgment', () => {
  const h = harness(null, { storage: new Map([[NOTICE_KEY, noticeRecord('acknowledged')]]) });
  const [opener, footerOpener] = h.document.querySelectorAll('[data-community-open]');
  opener.focus();
  h.get('[data-community-reading]').scrollTop = 250;
  h.get('[data-community-panel]').scrollTop = 350;
  h.emit('click', opener);
  assert.equal(h.get('[data-community-reading]').scrollTop, 0);
  assert.equal(h.get('[data-community-panel]').scrollTop, 0);
  assert.equal(h.document.activeElement, h.get('[data-community-title]'));
  h.emit('click', h.get('[data-community-close]'));
  assert.equal(h.document.activeElement, opener);
  assert.equal(h.storage.get(NOTICE_KEY), noticeRecord('acknowledged'));
  opener.focus(); h.emit('click', opener); opener.isConnected = false;
  h.emit('keydown', h.get('[data-community-title]'), { key: 'Escape' });
  assert.equal(h.document.activeElement, h.get('#main-content'));
  assert.equal(footerOpener.hidden, false);
  h.emit('click', footerOpener);
  assert.equal(h.document.activeElement, h.get('[data-community-title]'));
  h.emit('keydown', h.get('[data-community-title]'), { key: 'Escape' });
  assert.equal(h.document.activeElement, footerOpener);
});

test('storage getter/read/write failures fall back to session and page memory without blocking exit', () => {
  for (const failure of ['localGetterFails', 'localReadFails', 'localWriteFails']) {
    const h = harness(null, { fresh: true, [failure]: true });
    h.context.window.Views.openNotice();
    h.emit('click', h.get('[data-community-acknowledge]'));
    assert.equal(h.session.get(NOTICE_KEY), noticeRecord('acknowledged'));
    const reload = harness(null, { fresh: true, session: h.session, [failure]: true });
    assert.equal(reload.get('[data-community-modal]').hidden, true, failure);
  }
  for (const options of [
    { localGetterFails: true, sessionGetterFails: true },
    { localReadFails: true, sessionReadFails: true, localWriteFails: true, sessionWriteFails: true }
  ]) {
    const h = harness(null, { fresh: true, ...options });
    h.context.window.Views.openNotice();
    h.emit('click', h.get('[data-community-acknowledge]'));
    assert.equal(h.get('[data-community-modal]').hidden, true);
    h.context.window.Views.openNotice(true);
    assert.equal(h.get('[data-community-modal]').hidden, true, 'memory suppresses a second automatic attempt');
    const opener = h.get('[data-community-open]'); opener.focus(); h.emit('click', opener);
    assert.equal(h.get('[data-community-modal]').hidden, false, 'manual reopening bypasses memory');
    h.emit('click', h.get('[data-community-close]'));
    assert.equal(h.document.activeElement, opener);
  }
});

test('notice traps title/edge focus and guards search shortcuts/outside focus', () => {
  const h = harness(null, { fresh: true }), title = h.get('[data-community-title]');
  h.context.window.Views.openNotice();
  const close = h.get('[data-community-close]'), acknowledge = h.get('[data-community-acknowledge]');
  assert.equal(h.emit('keydown', title, { key: 'Tab' }).prevented, true);
  assert.equal(h.document.activeElement, close);
  assert.equal(h.emit('keydown', close, { key: 'Tab' }).prevented, undefined, 'native Tab can reach acknowledgment');
  h.emit('keydown', close, { key: 'Tab', shiftKey: true });
  assert.equal(h.document.activeElement, acknowledge);
  h.emit('keydown', acknowledge, { key: 'Tab' });
  assert.equal(h.document.activeElement, close);
  title.focus(); h.emit('keydown', title, { key: 'Tab', shiftKey: true });
  assert.equal(h.document.activeElement, acknowledge);
  for (const modifier of ['ctrlKey', 'metaKey']) {
    assert.equal(h.emit('keydown', acknowledge, { key: 'k', [modifier]: true }).prevented, true);
    assert.equal(h.document.activeElement, acknowledge);
  }
  h.get('.skip-link').focus(); h.emit('focusin', h.get('.skip-link'));
  assert.equal(h.document.activeElement, title);
  h.emit('click', close);
  h.emit('keydown', h.get('#main-content'), { key: 'k', ctrlKey: true });
  assert.equal(h.document.activeElement, h.get('[data-search-input]'));
});

test('notice exits preserve filters, search, sorting, collection and URL', () => {
  for (const selector of ['[data-community-acknowledge]', '[data-community-close]']) {
    const h = harness();
    h.change('status', 'live'); h.search('api');
    h.context.window.Views.state.expanded.add('gateways'); h.context.window.Views.renderGrid();
    const sort = h.target('[data-sort-select]'); sort.value = 'name'; h.emit('change', sort);
    const ids = h.ids(), href = h.context.location.href, opener = h.get('[data-community-open]');
    opener.focus(); h.emit('click', opener); h.emit('click', h.get(selector));
    assert.deepEqual(h.ids(), ids);
    assert.equal(h.get('[data-search-input]').value, 'api');
    assert.equal(h.context.location.href, href);
    assert.equal(h.document.activeElement, opener);
    assert.equal(h.get('[data-community-reading]').scrollTop, 0);
  }
});

test('notice/provider/guide/drawer transitions keep one top-level overlay and release locks', () => {
  const h = harness();
  h.context.window.Views.openProvider('museai');
  h.emit('click', h.get('[data-guide-open]'));
  h.context.window.Views.openNotice(true);
  assert.equal(h.get('[data-community-modal]').hidden, true);
  h.context.window.Views.openNotice();
  assert.equal(h.get('[data-prov-modal]').hidden, true);
  assert.equal(h.get('[data-guide-modal]').hidden, true);
  assert.equal(h.get('[data-prov-card]').inert, false);
  assert.equal(h.get('[data-directory-shell]').inert, true);
  h.context.window.Views.openProvider('museai');
  assert.equal(h.get('[data-community-modal]').hidden, true);
  assert.equal(h.get('[data-prov-modal]').hidden, false);
  assert.equal(h.get('[data-directory-shell]').inert, true);
  h.context.window.Views.closeModal();
  h.emit('click', h.get('[data-filters-toggle]'));
  h.context.window.Views.openNotice();
  assert.equal(h.document.body.classList.contains('filters-open'), false);
  assert.equal(h.get('.directory-main').inert, false);
  assert.equal(h.get('[data-directory-shell]').inert, true);
  h.emit('click', h.get('[data-community-close]'));
  assert.equal(h.get('[data-directory-shell]').inert, false);
  assert.equal(h.document.body.classList.contains('modal-open'), false);
});

test('notice initialization error leaves directory interactive', () => {
  const h = harness(null, { fresh: true, missingReading: true });
  assert.equal(h.get('[data-community-modal]').hidden, true);
  assert.equal(h.get('[data-directory-shell]').inert, false);
  assert.equal(h.document.body.classList.contains('modal-open'), false);
  assert.equal(h.context.window.Adapters.canonical.length,96); assert.ok(h.ids().includes('pixrouter'));
});

test('RoutixAI remains a single searchable gateway outside pins with its existing links and details', () => {
  const h=harness(null,{now:DEC15_RELEASE_TIME}),{Adapters:A,Views:V}=h.context.window;
  const provider=A.providers.find(p=>p.id==='routixai');
  assert.equal(A.providers.filter(p=>p.id==='routixai').length,1);
  assert.equal(A.canonical.filter(p=>p.id==='routixai').length,1);
  assert.equal(A.pins.includes(provider),false);
  assert.equal(A.pins[0].id,'pixrouter');
  assert.equal(A.pins[1].id,'jarvisai');
  assert.equal(A.pins[2].id,'chatflowsai');
  assert.ok(A.sections.find(s=>s.key==='gateways').items.includes(provider));
  assert.ok(A.newItems(DEC15_RELEASE_TIME).includes(provider));
  assert.notEqual(A.newItems(DEC15_RELEASE_TIME)[0],provider);
  assert.equal(A.newItems(DEC17_RELEASE_TIME)[0].id,'12zx');
  assert.ok(A.addedTime(A.newItems(DEC17_RELEASE_TIME)[0]) > A.addedTime(provider));
  assert.equal(provider.serviceType,'AI API Gateway');
  assert.equal(provider.url,'https://routixai.online/login?ref=vlTlJevJHVqZWJZB');
  assert.equal(provider.docsUrl,'https://routixai.online/models');
  assert.equal(A.checked(provider),false);
  assert.ok(fs.statSync(path.join(root,provider.logo)).size<100000);
  V.openProvider('routixai');
  assert.match(h.get('[data-prov-overview]').innerHTML,/Free, Go \(\$4\/month\), Plus \(\$10\/month\), Pro \(\$20\/month\) and Enterprise \(\$50\/month\)/);
  assert.match(h.get('[data-prov-overview]').innerHTML,/top up and pay per request/);
  assert.match(h.get('[data-prov-overview]').innerHTML,/vary by plan/);
  const chatflows=A.providers.find(p=>p.id==='chatflowsai');
  assert.ok(A.pins.includes(chatflows));
  assert.deepEqual(Array.from(A.pins,p=>p.id),['pixrouter','jarvisai','chatflowsai','xingchiapi','omniai','agentrouter']);
  assert.equal(chatflows.url,'https://ai.chatflowsai.com/affiliate');
  assert.equal(chatflows.modelStatus,'working');
  assert.equal(chatflows.modelSpotlight,'GPT 6.3 Astra');
  assert.deepEqual(Array.from(chatflows.models),['GPT-6.3 Astra','Gemini','Antigravity']);
  assert.ok(A.newItems(Date.parse('2026-12-27T14:31:00Z')).includes(chatflows));
  const chatflowsCard=V.cardMarkup(chatflows,'pinned');
  assert.match(chatflowsCard,/gateway-card/);
  assert.match(chatflowsCard,/gateway-blue/);
  assert.match(chatflowsCard,/gateway-glass-tiles/);
  assert.match(chatflowsCard,/Currently working/);
  assert.match(chatflowsCard,/<code>GPT 6\.3 Astra<\/code>/);
  assert.match(chatflowsCard,/<span class="api-tag[^"]*">Back<\/span>/);
  assert.ok(source('css/gateway-promotion.css').includes('.prov-card[data-provider-id=chatflowsai]'));
  V.openProvider('chatflowsai');
  assert.match(h.get('.prov-facts').innerHTML,/not been independently tested/);
  for (const id of ['pixrouter','chatflowsai']) {
    const card=V.cardMarkup(A.providers.find(p=>p.id===id),'pinned');
    assert.match(card,/gateway-card/);assert.match(card,/gateway-glass-tiles/);assert.doesNotMatch(card,/gateway-fire|gateway-embers/);
    assert.doesNotMatch(V.cardMarkup(A.providers.find(p=>p.id===id),'new'),/gateway-glass-tiles/);
  }
});

test('Exo Switch replaces only the campaign and points to the project and directory', () => {
  const html = source('index.html');
  assert.equal((html.match(/data-exo-open/g) || []).length, 2);
  assert.doesNotMatch(html,/data-routix-|Meet RoutixAI/);
  const promo = html.slice(html.indexOf('<div id="exo-spotlight"'),html.lastIndexOf('<script>'));
  assert.equal((promo.match(/role="tab"/g) || []).length,2);
  assert.match(promo,/href="https:\/\/github\.com\/Exortal\/exo-switch"/);
  assert.match(promo,/data-exo-discover href="#main-content"/);
  assert.doesNotMatch(promo,/data-track-provider|routixai/i);
  for (const name of ['icon','routing','usage']) {
    assert.ok(promo.includes('assets/exo-switch/'+name+'.webp'));
    assert.ok(fs.statSync(path.join(root,'assets/exo-switch',name+'.webp')).size>0);
  }
  const h = harness(null,{promo:true});
  const opener = h.get('[data-exo-open]');
  h.emit('click',opener);
  h.emit('click',h.get('[data-exo-discover]'));
  assert.equal(h.get('[data-exo-modal]').hidden,true);
  assert.equal(h.document.activeElement,h.get('#main-content'));
  assert.equal(h.get('#main-content').scrolled.block,'start');
});

test('Exo Switch sends no provider events while the RoutixAI listing still tracks details', () => {
  const h = harness(null, {promo:true}), sent = [];
  h.context.location.origin = 'https://example.com';
  h.context.fetch = (_, options) => { sent.push(JSON.parse(options.body)); return Promise.resolve(); };
  vm.runInContext(source('js/analytics.js'), h.context);
  for (const exit of ['cta', 'discover', 'close']) {
    h.emit('click', h.get('[data-exo-open]'));
    h.emit('click', h.get('[data-exo-tab]'));
    h.emit('click', h.get('[data-exo-larger]'));
    h.emit('click', h.get('[data-exo-' + exit + ']'));
  }
  assert.deepEqual(sent, []);
  h.emit('click', h.target('[data-prov-open]', {provOpen:'routixai'}));
  assert.equal(sent.length, 1);
  assert.equal(sent[0].event, 'provider_click');
  assert.equal(sent[0].properties.providerId, 'routixai');
});

test('Exo Switch spotlight owns focus, traps keyboard and does not alter community preferences', () => {
  const communityPreference=noticeRecord('dismissed');
  const h=harness(null,{promo:true,storage:new Map([[NOTICE_KEY,communityPreference]]),now:DEC15_RELEASE_TIME}),V=h.context.window.Views;
  assert.equal(h.get('[data-exo-modal]').hidden,false);
  assert.equal(h.get('[data-community-modal]').hidden,true);
  assert.equal(h.document.activeElement,h.get('[data-exo-title]'));
  assert.equal(h.get('[data-directory-shell]').inert,true);
  assert.equal(h.get('.skip-link').inert,true);
  V.openNotice(true);assert.equal(h.get('[data-community-modal]').hidden,true);
  h.emit('keydown',h.get('[data-exo-title]'),{key:'Tab'});
  assert.equal(h.document.activeElement,h.get('[data-exo-close]'));
  h.emit('keydown',h.get('[data-exo-close]'),{key:'Tab',shiftKey:true});
  assert.equal(h.document.activeElement,h.get('[data-exo-discover]'));
  h.emit('keydown',h.get('[data-exo-discover]'),{key:'Tab'});
  assert.equal(h.document.activeElement,h.get('[data-exo-close]'));
  assert.equal(h.emit('keydown',h.get('[data-exo-close]'),{key:'k',ctrlKey:true}).prevented,true);
  h.get('.skip-link').focus();h.emit('focusin',h.get('.skip-link'));
  assert.equal(h.document.activeElement,h.get('[data-exo-title]'));
  h.emit('keydown',h.get('[data-exo-close]'),{key:'Escape'});
  assert.equal(h.get('[data-exo-modal]').hidden,true);
  assert.equal(h.document.activeElement,h.get('#main-content'));
  assert.equal(h.get('[data-directory-shell]').inert,false);
  assert.equal(h.get('[data-community-modal]').hidden,true);
  assert.equal(h.storage.has(EXO_KEY),false);
  assert.equal(h.storage.get(NOTICE_KEY),communityPreference);
  V.openExo(true);assert.equal(h.get('[data-exo-modal]').hidden,true);
  const opener=h.target('[data-exo-open]');opener.focus();h.emit('click',opener);
  assert.equal(h.get('[data-exo-modal]').hidden,false);
  h.emit('click',h.target('[data-exo-cta]'));
  assert.equal(h.storage.has(EXO_KEY),false);
  assert.equal(h.document.activeElement,opener);
});

test('Exo Switch returns on reload and back navigation even with legacy or blocked storage', () => {
  for (const blocked of [true,false]) {
    const storage=new Map([[EXO_KEY,exoRecord('dismissed')]]);
    const options={promo:true,storage,localGetterFails:blocked,sessionGetterFails:blocked};
    const h=harness(null,options);
    h.emit('click',h.get('[data-exo-close]'));
    assert.equal(h.get('[data-exo-modal]').hidden,true);
    h.windowEvents.pageshow({persisted:false});
    assert.equal(h.get('[data-exo-modal]').hidden,true);
    h.windowEvents.pageshow({persisted:true});
    assert.equal(h.get('[data-exo-modal]').hidden,false);
    assert.equal(harness(null,options).get('[data-exo-modal]').hidden,false);
  }
});

test('notice markup has exact approved copy, API Hub logo, decorative mosaic and one CTA', () => {
  const html = source('index.html');
  const notice = html.slice(html.indexOf('<div class="community-veil"'), html.indexOf('<div id="exo-spotlight"'));
  const paragraphs = [...notice.matchAll(/<p class="community-[^"]+">([^<]+)<\/p>/g)].map(match => match[1]);
  assert.deepEqual(paragraphs, [
    'API HUB is an independent directory for discovering free and free-tier AI APIs. We do not own, operate, or guarantee the services listed.',
    'We also encourage visitors to evaluate promotional recommendations and referral links independently.',
    'Our commitment remains transparency, reliable information, and helping developers discover useful AI resources.'
  ]);
  assert.ok(notice.includes('role="dialog" aria-modal="true" aria-labelledby="community-title"'));
  assert.ok(notice.includes('class="community-mosaic" aria-hidden="true"'));
  assert.equal((notice.match(/<span><\/span>/g) || []).length, 24);
  assert.ok(notice.includes('src="assets/api-hub/symbol-blue.svg" alt=""'));
  assert.equal((notice.match(/<button/g) || []).length, 2, 'X and a single acknowledgment CTA');
  assert.ok(notice.includes('Acknowledge &amp; Continue'));
  assert.ok(!notice.includes('data-community-browse'));
  assert.ok(!notice.includes('community-cards'));
});
