import providers from '../.cloudflare/providers.mjs';

const categories = new Set(['recurring','signup','conditional','installed','roleplay','paid','bundles','gateways','marketplace','resources','review','disabled']);
const actions = new Set(['details','docs','signup','install','resource']);
const placements = new Set(['pinned','new','category','spotlight','modal']);
const versions = new Set(['2026-11-16-v2','2026-11-23-v3','2026-12-09-v4','2026-12-10-v5','2026-12-14-v6','2026-12-14-v7','2026-12-15-v8','2026-12-15-v9','2026-12-15-v10','2026-12-16-v11','2026-12-16-v12','2026-12-27-v19']);
const reply = status => new Response(null, {status, headers: {'Cache-Control':'no-store'}});

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== '/api/events') {
      if (url.pathname === '/') { const index = new URL(request.url); index.pathname = '/index.html'; return env.ASSETS.fetch(new Request(index, request)); }
      return env.ASSETS.fetch(request);
    }
    if (request.method !== 'POST') return reply(405);
    let origin;
    try { origin = new URL(request.headers.get('Origin')); } catch { return reply(403); }
    if (origin.origin !== url.origin) return reply(403);
    if (Number(request.headers.get('Content-Length')) > 4096) return reply(413);
    const raw = await request.text();
    if (new TextEncoder().encode(raw).byteLength > 4096) return reply(413);
    let body;
    try { body = JSON.parse(raw); } catch { return reply(400); }
    const {event, properties:p} = body || {};
    if (!p || typeof p !== 'object' || !versions.has(p.orderVersion)) return reply(400);
    const safe = {orderVersion:p.orderVersion};
    if (event === 'provider_click' && Object.hasOwn(providers,p.providerId) && actions.has(p.action) && placements.has(p.placement)) {
      Object.assign(safe,{providerId:p.providerId,category:providers[p.providerId],action:p.action,placement:p.placement});
    } else if (['category_nav','category_expand'].includes(event) && categories.has(p.category)) {
      safe.category=p.category;
      if (event==='category_expand') safe.expanded=p.expanded===true;
    } else if (event==='filter_toggle' && ['noCard','install','credits','category','status','protocol'].includes(p.key)) {
      Object.assign(safe,{key:p.key,active:p.active===true});
    } else return reply(400);
    console.info(JSON.stringify({event,properties:safe}));
    return reply(204);
  }
};
