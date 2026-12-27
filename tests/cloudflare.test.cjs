const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const vercelConfig = JSON.parse(fs.readFileSync(path.join(root,'vercel.json'),'utf8'));
const wranglerConfig = JSON.parse(fs.readFileSync(path.join(root,'wrangler.jsonc'),'utf8'));

test('Vercel and Wrangler build and deploy the same generated static directory', () => {
  assert.equal(vercelConfig.framework,null);
  assert.equal(vercelConfig.buildCommand,'npm run build:static');
  assert.equal(vercelConfig.outputDirectory,'dist');
  assert.equal(vercelConfig.functions['api/events.js'].includeFiles,'js/providers.js');
  assert.equal(wranglerConfig.build.command,'npm run build:static');
  assert.equal(wranglerConfig.assets.directory,'./dist');
  assert.ok(JSON.parse(fs.readFileSync(path.join(root,'package.json'),'utf8')).scripts['deploy:vercel']);
});

test('public build excludes private files and includes every current page and asset', () => {
  const list = fs.readdirSync(path.join(root,'dist'),{recursive:true}).map(String);
  assert.ok(list.includes('index.html') && list.includes('setup.html'));
  assert.ok(!list.some(name => /-reference\.jpg$/i.test(name)));
  assert.ok(!list.some(name=>/\.env|\.git|\.impeccable|research|tests|\.json$/i.test(name)));
  for(const page of ['index.html','setup.html']) {
    const html=fs.readFileSync(path.join(root,'dist',page),'utf8');
    assert.match(html,/<title>API-HUB(?: \| Setup guides)?<\/title>/);
    assert.ok(html.includes('rel="canonical" href="https://api-hub-2026.tsmhabib03.workers.dev/'));
    assert.ok(html.includes('https://new-free-api-providers-2026.vercel.app/'));
    assert.ok(html.includes('<title>') && html.includes('static/js/'));
    for(const [,asset] of html.matchAll(/(?:src|href)="(static\/[^"?#]+)/g))assert.ok(fs.existsSync(path.join(root,'dist',asset)),asset);
  }
  assert.match(fs.readFileSync(path.join(root,'dist/_headers'),'utf8'),/max-age=31536000, immutable/);
  const manifest=JSON.parse(fs.readFileSync(path.join(root,'.cloudflare/asset-manifest.json'),'utf8'));
  const vm=require('node:vm'),original={window:{}},built={window:{}};
  vm.runInNewContext(fs.readFileSync(path.join(root,'js/providers.js'),'utf8'),original);
  vm.runInNewContext(fs.readFileSync(path.join(root,'dist',manifest['js/providers.js']),'utf8'),built);
  assert.deepEqual(Array.from(built.window.PROVIDERS,p=>[p.id,p.url]),Array.from(original.window.PROVIDERS,p=>[p.id,p.url]));
  for(const provider of built.window.PROVIDERS)if(provider.logo)assert.ok(fs.existsSync(path.join(root,'dist',provider.logo)),provider.id);
  assert.ok(fs.existsSync(path.join(root,'dist/assets/fonts/dm-sans-latin-v17.woff2')));
  assert.ok(!fs.existsSync(path.join(root,'dist/api/events.js')));
});

test('Worker routes assets and sanitizes same-origin events without private properties', async () => {
  const {default:worker} = await import('../cloudflare/worker.mjs');
  const base='https://api-hub.example.workers.dev';
  const logs=[],original=console.info;
  console.info=value=>logs.push(JSON.parse(value));
  const body={event:'provider_click',properties:{orderVersion:'2026-12-16-v11',providerId:'omniai',action:'details',placement:'modal',category:'fake',query:'private',referral:'secret'}};
  const invoke=(data=body,origin=base,method='POST')=>worker.fetch(new Request(base+'/api/events',{method,headers:{Origin:origin},...(method==='POST'?{body:JSON.stringify(data)}:{})}),{});
  try {
    assert.equal((await invoke()).status,204);
    assert.equal((await invoke({...body,properties:{...body.properties,orderVersion:'2026-12-27-v19',providerId:'salgrouter',placement:'new'}})).status,204);
    assert.deepEqual(Object.keys(logs[0].properties).sort(),['action','category','orderVersion','placement','providerId']);
    assert.notEqual(logs[0].properties.category,'fake');
    assert.ok(!JSON.stringify(logs).includes('secret'));
    assert.equal((await invoke(body,'https://foreign.example')).status,403);
    assert.equal((await invoke(body,base,'GET')).status,405);
    assert.equal((await invoke({event:'unknown',properties:body.properties})).status,400);
    assert.equal((await invoke({...body,properties:{...body.properties,providerId:'unknown'}})).status,400);
    assert.equal((await worker.fetch(new Request(base+'/api/events',{method:'POST',headers:{Origin:base},body:'not-json'}),{})).status,400);
    assert.equal((await invoke({...body,padding:'a'.repeat(5000)})).status,413);
    const response=await worker.fetch(new Request(base+'/setup.html'),{ASSETS:{fetch:request=>new Response(new URL(request.url).pathname)}});
    assert.equal(await response.text(),'/setup.html');
    const home=await worker.fetch(new Request(base+'/'),{ASSETS:{fetch:request=>new Response(new URL(request.url).pathname)}});
    assert.equal(await home.text(),'/index.html');
  } finally { console.info=original; }
});
