/* Provider discovery state and shared modal. Provider records remain the source of truth. */
(() => {
  const A = window.Adapters;
  if (!A || !Array.isArray(window.PROVIDERS) || !A.providers.length) {
    window.directoryLoadFailed?.();
    return;
  }
  const esc = A.esc;
  const creditPromotion = p => p.creditPromotion && !A.isOff(p) ?
    '<div class="omniai-credit-offer" aria-label="OmniAI credit and daily reward offer"><div><strong>'+esc(p.creditPromotion.credits)+'</strong><span>'+esc(p.creditPromotion.creditLabel)+'</span></div><div><strong>'+esc(p.creditPromotion.daily)+'</strong><span>'+esc(p.creditPromotion.dailyLabel)+'</span></div></div>' : '';
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const refreshIcons = () => { try { window.lucide?.createIcons(); } catch { /* Icons cannot block discovery. */ } };
  const protoLabel = key => key === 'anthropic' ? 'Anthropic' : key === 'openai' ? 'OpenAI' : key;
  const FREE_SHAPE = { 'signup-credit': 'Free credit', 'invite-bonus': 'Invite bonus', 'free-tier': 'Free tier' };
  const shell = $('[data-directory-shell]');
  const sidebar = $('.filter-sidebar');
  const searchInput = $('[data-search-input]');
  const state = { query: searchInput.value.trim(), quick: new Set(), expanded: new Set(), archives: new Set(), sort: 'curated', filters: Object.fromEntries(A.filters.map(g => [g.key, new Set()])) };
  const modal = {
    veil: $('[data-prov-modal]'), card: $('[data-prov-card]'), logo: $('[data-prov-modal-logo]'),
    name: $('[data-prov-modal-name]'), kind: $('[data-prov-modal-kind]'), blurb: $('[data-prov-modal-blurb]'),
    credit: $('[data-prov-modal-credit]'), notice: $('[data-prov-modal-notice]'), returned: $('[data-prov-modal-return]'),
    models: () => $('.prov-models', $('[data-prov-modal]')),
    facts: () => $('.prov-facts', $('[data-prov-modal]')), act: () => $('.prov-act', $('[data-prov-modal]'))
  };
  let lastFocus = null, currentId = null, filterFocus = null;
  const community = {
    veil: $('[data-community-modal]'), panel: $('[data-community-panel]'),
    title: $('[data-community-title]'), reading: $('[data-community-reading]')
  };
  const NOTICE_KEY = 'aip2026.community-notice';
  const NOTICE_VERSION = '2026-11-v1';
  let noticeMemory = null, noticeFocus = null;
  const noticeIsOpen = () => !!community.veil && !community.veil.hidden;
  const exo = { veil: $('[data-exo-modal]'), panel: $('[data-exo-panel]'), title: $('[data-exo-title]') };
  const EXO_KEY = 'aip2026.exo-switch';
  const EXO_VERSION = '2026-12-v1';
  let exoMemory = null, exoFocus = null, exoExitTimer = null;
  const exoIsOpen = () => !!exo.veil && !exo.veil.hidden;
  const exoTabs = $$('[data-exo-tab]');
  function selectExoTab(selected) {
    exoTabs.forEach(tab => {
      const active = tab === selected;
      const panel = $('#' + tab.getAttribute('aria-controls'));
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      panel.inert = !active;
      panel.setAttribute('aria-hidden', String(!active));
      if (!active) return;

      const image = $('img', panel);
      const larger = $('[data-exo-larger]');
      larger.href = image.dataset.src;
      larger.setAttribute('aria-label', 'View larger ' + tab.textContent + ' screenshot (opens in a new tab)');
      // Each image owns its state, so a slow response cannot change the selected view.
      if (!image.hasAttribute('src')) image.src = image.dataset.src;
    });
  }
  for (const tab of exoTabs) {
    const panel = $('#' + tab.getAttribute('aria-controls'));
    const image = $('img', panel);
    image.addEventListener('load', () => image.classList.add('is-ready'));
    image.addEventListener('error', () => {
      image.hidden = true;
      $('[role="status"]', panel).hidden = false;
    });
    tab.addEventListener('click', () => selectExoTab(tab));
    tab.addEventListener('keydown', event => {
      const offsets = {ArrowLeft: -1, ArrowRight: 1};
      let index = exoTabs.indexOf(tab);
      if (event.key === 'Home') index = 0;
      else if (event.key === 'End') index = exoTabs.length - 1;
      else if (offsets[event.key]) index = (index + offsets[event.key] + exoTabs.length) % exoTabs.length;
      else return;
      event.preventDefault();
      // Manual activation keeps Usage unloaded until Enter, Space or click.
      tab.tabIndex = -1;
      exoTabs[index].tabIndex = 0;
      exoTabs[index].focus();
    });
  }
  function readExo() {
    if (exoMemory) return exoMemory;
    for (const name of ['localStorage', 'sessionStorage']) {
      try {
        const record = JSON.parse(window[name].getItem(EXO_KEY));
        if (record?.version === EXO_VERSION && ['dismissed', 'started'].includes(record.disposition)) {
          exoMemory = record;
          return record;
        }
      } catch { /* Storage may be blocked or contain an invalid record. */ }
    }
    return null;
  }
  function saveExo(disposition) {
    exoMemory = { version: EXO_VERSION, disposition };
    for (const name of ['localStorage', 'sessionStorage']) {
      try { window[name].setItem(EXO_KEY, JSON.stringify(exoMemory)); } catch { /* Memory still suppresses a repeat. */ }
    }
  }
  function finishExoClose() {
    if (exoExitTimer !== null) clearTimeout(exoExitTimer);
    exoExitTimer = null;
    exo.veil.hidden = true;
    exo.veil.classList.remove('is-closing');
    syncDialogBackground();
    const target = exoFocus;
    exoFocus = null;
    restoreFocus(target);
  }
  function closeExo(disposition = 'dismissed', immediate = false) {
    if (!exoIsOpen()) return;
    saveExo(disposition);
    if (immediate || reduceMotion() || !window.setTimeout) { finishExoClose(); return; }
    if (exoExitTimer !== null) return;
    exo.veil.classList.add('is-closing');
    exoExitTimer = setTimeout(finishExoClose, 140);
  }
  function openExo(automatic = false, opener = document.activeElement) {
    if (!exo.veil || !exo.panel || !exo.title) return false;
    if (exoIsOpen() && exoExitTimer === null) return false;
    if (automatic && (readExo() || noticeIsOpen() || !modal.veil.hidden || !guide.veil.hidden || document.body.classList.contains('filters-open'))) return false;
    if (exoExitTimer !== null) { clearTimeout(exoExitTimer); exoExitTimer = null; }
    closeNotice(); closeModal(); closeFilters();
    exoFocus = automatic ? $('#main-content') : opener;
    exo.veil.classList.remove('is-closing');
    exo.veil.hidden = false;
    exo.panel.scrollTop = 0;
    selectExoTab(exoTabs[0]);
    syncDialogBackground();
    exo.title.focus({ preventScroll: true });
    return true;
  }
  function validNotice(raw) {
    try {
      const record = JSON.parse(raw);
      return record?.version === NOTICE_VERSION && ['acknowledged', 'dismissed'].includes(record.disposition) ? record : null;
    } catch { return null; }
  }
  function readNotice() {
    let record = noticeMemory;
    for (const name of ['localStorage', 'sessionStorage']) {
      try {
        const saved = validNotice(window[name].getItem(NOTICE_KEY));
        if (saved && (!record || saved.disposition === 'acknowledged')) record = saved;
      } catch { /* Storage access itself may throw; session or memory still works. */ }
    }
    noticeMemory = record;
    return record;
  }
  function saveNotice(disposition) {
    const previous = readNotice();
    noticeMemory = { version: NOTICE_VERSION, disposition: previous?.disposition === 'acknowledged' ? 'acknowledged' : disposition };
    const raw = JSON.stringify(noticeMemory);
    for (const name of ['localStorage', 'sessionStorage']) {
      try { window[name].setItem(NOTICE_KEY, raw); } catch { /* Page-memory suppression remains available. */ }
    }
  }
  function syncDialogBackground() {
    const open = exoIsOpen() || noticeIsOpen() || !modal.veil.hidden || !guide.veil.hidden;
    shell.inert = open;
    const skip = $('.skip-link');
    if (skip) skip.inert = open || document.body.classList.contains('filters-open');
    document.body.classList.toggle('modal-open', open);
  }
  function restoreFocus(element) {
    const target = element instanceof HTMLElement && element.isConnected !== false && element.offsetParent !== null && !element.inert
      ? element : $('#main-content');
    target?.focus({ preventScroll: true });
  }
  function openNotice(automatic = false, opener = document.activeElement) {
    if (!community.veil || !community.panel || !community.title || !community.reading || noticeIsOpen()) return;
    if (automatic && (readNotice() || exoIsOpen() || !modal.veil.hidden || !guide.veil.hidden || document.body.classList.contains('filters-open'))) return;
    const returnTarget = automatic ? $('#main-content') : opener;
    // The notice is a top-level dialog. Only provider details can nest a guide.
    closeExo('dismissed', true); closeModal(); closeFilters();
    noticeFocus = returnTarget;
    community.panel.scrollTop = 0;
    community.reading.scrollTop = 0;
    community.veil.hidden = false;
    syncDialogBackground();
    community.title.focus({ preventScroll: true });
  }
  function closeNotice(disposition = 'dismissed') {
    if (!noticeIsOpen()) return;
    saveNotice(disposition);
    community.veil.hidden = true;
    syncDialogBackground();
    const returnTarget = noticeFocus;
    noticeFocus = null;
    restoreFocus(returnTarget);
  }
  const safeUrl = value => {
    if (!value) return null;
    try { return /^https?:$/.test(new URL(value, location.href).protocol) ? value : value === 'setup.html' ? value : null; } catch { return null; }
  };
  const docsLink = p => {
    const value = safeUrl(A.docsUrl(p));
    if (!value) return null;
    const url = new URL(value, location.href);
    return /\/setup\.html\/?$/i.test(url.pathname) ? null : value;
  };
  const metricsMarkup = p => '<dl class="api-metrics" aria-label="Published API metrics">' + A.metrics(p).map(m =>
    '<div><dt>' + esc(m.label) + '</dt><dd class="' + (m.value === null ? 'is-unknown' : '') + '">' + esc(m.display) + '</dd></div>').join('') + '</dl>';
  const external = url => url.startsWith('setup.html') ? '' : ' target="_blank" rel="noopener noreferrer"';
  const dateLabel = p => {
    const value = p.updatedAt || p.addedAt;
    if (!value) return 'Date unknown';
    const date = new Date(value + 'T12:00:00');
    return isNaN(date.getTime()) ? 'Date unknown' : date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };
  function fillProvider(p) {
    currentId = p.id;
    modal.card.dataset.providerId = p.id;
    modal.veil.classList.toggle('is-jarvis-modal', p.id === 'jarvisai');
    modal.card.classList.toggle('gateway-detail', ['pixrouter','routixai'].includes(p.id));
    modal.logo.src = A.logo(p); modal.logo.alt = p.name + ' logo';
    modal.name.textContent = p.name;
    modal.returned.textContent = A.isReturned(p) ? p.name + ' is back' : '';
    modal.returned.hidden = !A.isReturned(p);
    modal.card.classList.toggle('is-off', A.isOff(p));
    modal.card.classList.toggle('is-flagged', A.isCaveat(p));
    modal.kind.innerHTML = p.id === 'jarvisai'
      ? '<span class="jarvis-modal-badge jarvis-status-badge"><i data-lucide="circle-check" aria-hidden="true"></i><span>Site live</span></span><span class="jarvis-modal-badge jarvis-model-badge"><span class="jarvis-gpt-mark" aria-hidden="true">GPT</span><code>' + esc(p.modelSpotlight || p.models?.[0] || 'Model unlisted') + '</code></span>'
      : esc([A.statusLabel(p), A.kindLabel(p)].filter(Boolean).join(' · '));
    modal.kind.classList.toggle('is-off', A.isOff(p));
    modal.kind.classList.toggle('is-flagged', A.isCaveat(p));
    const description = p.blurb || p.offer || 'Provider details have not been published.';
    const offer = p.offer || '';
    const notice = p.statusNote || (!A.isLive(p) ? A.statusLabel(p) : '');
    const sameText = (a, b) => a.trim().replace(/\s+/g, ' ').toLowerCase() === b.trim().replace(/\s+/g, ' ').toLowerCase();
    modal.blurb.textContent = description;
    // Keep repeated warnings prominent without displaying the same paragraph twice.
    modal.blurb.classList.toggle('prov-notice', !!notice && sameText(description, notice));
    modal.credit.textContent = offer;
    modal.credit.hidden = !!p.creditPromotion || !offer || sameText(offer, description) || (!!notice && sameText(offer, notice));
    const promotion = $('[data-prov-promotion]');
    if (promotion) { promotion.innerHTML = creditPromotion(p); promotion.hidden = !p.creditPromotion || A.isOff(p); }
    const event = $('[data-prov-event]');
    event.hidden = !p.event;
    event.innerHTML = p.event ? '<p class="prov-event-kicker"><i data-lucide="zap"></i>' + esc(p.event.label) + '</p>' +
      '<p class="prov-event-duration">' + esc(p.event.duration) + '</p><ul>' +
      p.event.rewards.map(reward => '<li>' + esc(reward) + '</li>').join('') + '</ul>' : '';
    const routes = (p.protocol || []).map(protoLabel).join(' + ');
    const models = p.models || [];
    const modelSummary = models.length ? models.slice(0, 3).join(', ') + (models.length > 3 ? ' and ' + (models.length - 3) + ' more' : '') : p.modelsNote || 'Models not documented';
    $('[data-prov-modal-route]').textContent = modelSummary + ' · ' +
      (routes ? routes + ' client route' + ((p.protocol || []).length > 1 ? 's' : '') : 'Client route not documented');
    modal.notice.textContent = notice;
    modal.notice.hidden = !notice || sameText(notice, description);
    modal.models().innerHTML = models.length ? models.map(m => '<code>' + esc(m) + '</code>').join('') :
      '<code class="more">' + esc(p.modelsNote || 'Models unknown — the provider does not publish its model IDs.') + '</code>';
    const facts = [
      ['Client route', routes || 'Not documented'], ['API Category', A.categories(p).join(', ')],
      ['Authentication', A.authTypes(p).map(A.authLabel).join(', ')], ['Card required', p.noCard ? 'No card needed' : 'Not documented'],
      ['Added', p.addedAt || 'Not documented'], ['Evidence checked', p.evidence?.checkedAt || 'Not documented'], ['Inference', 'Not tested for inference'], ...(p.softwareNote ? [['Software note', p.softwareNote + '. Visual UI comparison pending; no effect on rank.']] : []), ...(p.modelsNote ? [['Catalog note', p.modelsNote]] : []),
      ...(p.gatewayFeatures || []).map((feature, index) => ['Gateway feature ' + (index + 1), feature]),
      ...A.features(p).filter(([key]) => key === 'Data format' || key === 'Rate limit')
    ];
    modal.facts().innerHTML = facts.map(([key, value]) => '<div><dt>' + esc(key) + '</dt><dd>' + esc(value) + '</dd></div>').join('');
    $('[data-prov-modal-metrics]').innerHTML = metricsMarkup(p);
    const docs = docsLink(p), signup = safeUrl(p.url), official = safeUrl(p.officialUrl);
    const docsNote = $('[data-prov-docs-note]');
    docsNote.hidden = !!docs;
    docsNote.textContent = docs ? '' : 'Provider documentation is not listed.';
    modal.act().innerHTML = (official ? '<a class="prov-docs" data-track-action="docs" data-track-provider="' + esc(p.id) + '" href="' + esc(official) + '" target="_blank" rel="noopener noreferrer"><i data-lucide="globe"></i>Use its official website</a>' : '') +
      (docs ? '<a class="prov-docs" data-track-action="docs" data-track-provider="' + esc(p.id) + '" href="' + esc(docs) + '"' + external(docs) + '><i data-lucide="book-open"></i>View Documentation</a>' : '') +
      (A.isOff(p) || !signup ? '<span class="prov-offline" aria-disabled="true"><i data-lucide="circle-off"></i>' +
      (A.isOff(p) ? 'Disabled in this directory' : 'Sign-up link not available') + '</span>' :
      '<a class="prov-signin" data-track-action="' + (p.installNeeded ? 'install' : p.actionLabel === 'View resource' ? 'resource' : 'signup') + '" data-track-provider="' + esc(p.id) + '" href="' + esc(signup) + '" target="_blank" rel="noopener noreferrer">' + esc(p.actionLabel || 'Get API') + '<i data-lucide="arrow-right"></i></a>');
    const evidence = $('[data-prov-evidence]');
    const sources = (p.evidence?.sources || []).filter(url => safeUrl(url) && !(A.isOff(p) && url === signup));
    evidence.innerHTML = '<strong>' + (A.checked(p) ? 'Checked' : 'Public research') + '</strong><span>Not tested for inference · ' + esc(p.evidence?.checkedAt?.slice(0,10) || 'Date unknown') + '</span>' + (sources.length ? '<details><summary>Evidence sources</summary><ul>' + sources.map((url,i)=> '<li><a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">Source ' + (i+1) + ' · ' + esc(new URL(url).hostname) + '</a></li>').join('') + '</ul></details>' : '');
    const overview = $('[data-prov-overview]');
    if (overview) {
      const template = document.getElementById('provider-overview-' + p.id);
      overview.innerHTML = template?.innerHTML || '';
      overview.hidden = !template;
    }
    $('.prov-technical', modal.card).open = false;
    $('[data-prov-guide]').hidden = !p.onboarding;
    modal.card.scrollTop = 0;
    refreshIcons();
  }
  function openProvider(id) {
    const p = A.providers.find(x => x.id === id);
    if (!p) return;
    closeExo('dismissed', true); closeNotice();
    closeFilters();
    fillProvider(p);
    if (modal.veil.hidden) lastFocus = document.activeElement;
    modal.veil.hidden = false;
    syncDialogBackground();
    $('[data-prov-close]').focus();
  }
  function closeModal() {
    if (!guide.veil.hidden) closeGuide();
    if (modal.veil.hidden) return;
    modal.veil.hidden = true;
    syncDialogBackground();
    restoreFocus(lastFocus); lastFocus = null;
  }
  const guide = {
    veil: $('[data-guide-modal]'),
    title: $('[data-guide-title]'),
    intro: $('[data-guide-intro]'),
    window: $('[data-guide-window]'),
    steps: $('[data-guide-steps]'),
    codeBtn: $('[data-copy-code]'),
    codeLabel: $('[data-copy-label]'),
    status: $('[data-copy-status]'),
    link: $('[data-guide-link]')
  };
  let guideFocus = null;
  let copyTimer = null;

  function fillGuide(p) {
    const on = p.onboarding;
    guide.title.textContent = on.title;
    guide.intro.textContent = on.intro;
    guide.window.textContent = on.window;
    guide.steps.innerHTML = on.steps.map(step => `<li><span>${esc(step.text)}</span>${
      step.link ? ` <a href="${esc(step.link.href)}" target="_blank" rel="noopener noreferrer">${esc(step.link.label)}</a>` : ''
    }</li>`).join('');
    guide.codeBtn.dataset.copyCode = on.code;
    $('code', guide.codeBtn).textContent = on.code;
    guide.codeLabel.textContent = 'Copy';
    guide.status.textContent = '';
    guide.link.href = on.link.href;
    guide.link.innerHTML = `Open ${esc(on.link.label)} <i data-lucide="arrow-up-right"></i>`;
  }

  function openGuide() {
    const p = A.providers.find(x => x.id === currentId);
    if (!p || !p.onboarding || !guide.veil) return;
    fillGuide(p);
    guideFocus = document.activeElement;
    guide.veil.hidden = false;
    modal.card.inert = true;
    refreshIcons();
    $('[data-guide-close]', guide.veil)?.focus();
  }

  function closeGuide() {
    if (!guide.veil || guide.veil.hidden) return;
    guide.veil.hidden = true;
    modal.card.inert = false;
    if (guideFocus instanceof HTMLElement && guideFocus.offsetParent !== null) guideFocus.focus();
    guideFocus = null;
  }

  function copyGuideCode(button) {
    const text = button.dataset.copyCode || '';
    const fallback = () => {
      const area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.cssText = 'position:fixed;top:0;left:-9999px;opacity:0';
      document.body.appendChild(area);
      area.select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch {}
      area.remove();
      return ok;
    };
    const settle = ok => {
      guide.codeLabel.textContent = ok ? 'Copied' : 'Select manually';
      guide.status.textContent = ok
        ? 'Invitation code copied to the clipboard.'
        : 'Copy failed — select the code and copy it manually.';
      clearTimeout(copyTimer);
      copyTimer = setTimeout(() => {
        guide.codeLabel.textContent = 'Copy';
        guide.status.textContent = '';
      }, 2400);
    };
    if (!navigator.clipboard?.writeText) { settle(fallback()); return; }
    navigator.clipboard.writeText(text).then(() => settle(true), () => settle(fallback()));
  }

  function trapFocus(event) {
    if (event.key !== 'Tab') return;
    const veil = exoIsOpen() ? exo.veil : noticeIsOpen() ? community.veil : guide.veil && !guide.veil.hidden ? guide.veil
      : modal.veil && !modal.veil.hidden ? modal.veil : null;
    if (!veil) return;
    const focusables = $$('a[href],button:not([disabled]),summary,[tabindex]:not([tabindex="-1"])', veil)
      .filter(el => el.offsetParent !== null && el.tabIndex !== -1 && !el.closest('[inert]'));
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    const outsideTabOrder = !focusables.includes(document.activeElement);
    if (event.shiftKey && (document.activeElement === first || outsideTabOrder)) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && (document.activeElement === last || outsideTabOrder)) { event.preventDefault(); first.focus(); }
  }


  const track = (event,props) => window.DirectoryAnalytics?.track(event,props);
  const filtering = () => !!state.query || !!state.quick.size || Object.values(state.filters).some(s=>s.size);
  let matchingProviders = null;
  const matches = p => matchingProviders ? matchingProviders.has(p) : A.matches(p,state.query,state.quick,state.filters);
  function renderFilters() {
    $('[data-filter-groups]').innerHTML = A.filters.map(group =>
      '<fieldset class="filter-group"><legend>' + esc(group.title) + '</legend>' + group.options.map(option => {
        const count = A.providers.filter(p => A.filterValues(p, group.key).includes(option.value)).length;
        return '<label class="filter-option"><input type="checkbox" data-filter-group="' + group.key + '" value="' + esc(option.value) + '"' +
          (state.filters[group.key].has(option.value) ? ' checked' : '') + (!count ? ' disabled' : '') + '><span>' + esc(option.label) +
          '</span><span class="filter-option-count">' + count + '</span></label>';
      }).join('') + '</fieldset>').join('');
  }
  function cardMarkup(p,placement='category') {
    const off=A.isOff(p), signup=safeUrl(p.url);
    const badges = new Set([
      ...(placement==='new' && thisWeek(p) ? ['NEW'] : []), ...(p.badges||[]),
      ...(placement==='new' && A.checked(p) ? ['Checked'] : []),
      ...(p.installNeeded && !p.badges?.includes('Unverified') ? ['Install needed'] : []),
      ...(p.noCard ? ['No card'] : []), ...(p.signupCredit ? ['Free credits'] : []),
      ...(p.protocol||[]).slice(0,2).map(protoLabel)
    ]);
    const tones = {Back:'return-label', NEW:'new', Referral:'referral', OpenAI:'route', Anthropic:'route',
      'Free chat':'benefit', 'Free tier':'benefit', 'Free credits':'benefit', 'No card':'benefit', Checked:'benefit'};
    const tags = p.id==='jarvisai' ? '' : [...badges].map(b=>'<span class="api-tag '+(tones[b]||'')+'">'+esc(b)+'</span>').join('');
    const logo='<span class="api-logo"><img src="'+esc(A.logo(p))+'" alt="" loading="'+(placement==='pinned'?'eager':'lazy')+'" decoding="async" width="40" height="40"></span>';
    const kind=p.id==='jarvisai' ? '' : '<span class="api-date">'+esc(p.serviceType||'Provider')+'</span>';
    const title=p.id==='jarvisai' ? '<h3 class="api-title jarvis-display-title"><button type="button" aria-haspopup="dialog" data-prov-open="jarvisai" aria-label="Open details for Jarvis AI"><span>Jarvis</span><span>AI</span></button></h3>' : '<h3 class="api-title"><button type="button" aria-haspopup="dialog" data-prov-open="'+esc(p.id)+'" aria-label="Open details for '+esc(p.name)+'">'+esc(p.name)+'</button></h3>';
    const bonus=p.subscriberBonus;
    const highlight=bonus && !off ? '<p class="subscriber-bonus"><strong>'+esc(bonus.amount)+' <span>in API credits</span></strong>'+esc(bonus.note)+(p.dailyBonus?'<span class="daily-credit"><b>'+esc(p.dailyBonus.amount)+'</b> '+esc(p.dailyBonus.label)+'</span>':'')+'</p>' : '';
    const listingMeta=p.newListing?.ownerSubmitted?'Owner-submitted':'Research '+(p.evidence?.checkedAt?.slice(0,10)||'date unknown');
    const content=p.id==='jarvisai' ? '<p class="api-desc jarvis-editorial-copy"><strong>Developer credits</strong> for Codex CLI and desktop, with a <strong>300 Sign-Up Bonus</strong> for fast claim and instant access.</p>'+highlight+
      '<div class="api-card-meta"><span class="status-dot"></span>'+esc(A.statusLabel(p))+'<span> · </span><span>Research '+esc(p.evidence?.checkedAt?.slice(0,10)||'date unknown')+'</span></div>' : '<p class="api-desc">'+esc(p.blurb||'Details not documented.')+'</p>'+highlight+creditPromotion(p)+
      (placement==='new'?'<p class="check-label">Not tested for inference</p>':'')+
      '<div class="api-card-meta"><span class="status-dot"></span>'+esc(A.statusLabel(p))+'<span>·</span><span>'+esc(listingMeta)+'</span></div>';
    const modelSpotlight=placement==='pinned'&&p.modelSpotlight?'<div class="jarvis-live-highlight" aria-label="Model status reported by the directory owner"><span class="jarvis-card-badge jarvis-working-badge"><i data-lucide="circle-check" aria-hidden="true"></i><span>Currently working</span></span><span class="jarvis-card-badge jarvis-gpt-badge"><span class="jarvis-gpt-mark" aria-hidden="true">GPT</span><code>'+esc(p.modelSpotlight)+'</code></span></div>':'';
    const actionType = p.installNeeded ? 'install' : p.actionLabel === 'View resource' ? 'resource' : 'signup';
    const actions='<div class="api-actions">'+
      (off||!signup?'<span class="button-secondary is-disabled" aria-disabled="true">Disabled</span>':'<a class="button-primary" data-track-action="'+actionType+'" href="'+esc(signup)+'" target="_blank" rel="noopener noreferrer" aria-label="Get Started with '+esc(p.name)+'">Get Started<i data-lucide="arrow-up-right"></i></a>')+'</div>';
    const gateway = placement === 'pinned' && ['pixrouter', 'routixai'].includes(p.id);
    const glass = gateway ? '<span class="gateway-glass-tiles" aria-hidden="true">'+ '<i></i>'.repeat(8) +'</span>' : '';
    const jarvisPixelGrid=p.id==='jarvisai'&&placement==='pinned' ? '<span class="jarvis-pixel-grid" aria-hidden="true">'+ '<i></i>'.repeat(12) +'</span>' : '';
    const identity=p.id==='jarvisai'?'<div class="jarvis-card-identity">'+logo+title+'</div>':null;
    const body=glass+jarvisPixelGrid+(identity||'<div class="api-card-top">'+logo+kind+'</div>'+title)+(tags?'<div class="api-tags">'+tags+'</div>':'')+modelSpotlight+content+actions;
    return '<li class="api-card'+(gateway?' gateway-card '+(p.id==='routixai'?'gateway-blue':'gateway-red'):'')+(placement==='pinned'&&p.modelSpotlight?' jarvis-highlight-card':'')+(off?' is-off':A.isCaveat(p)?' is-flagged':'')+'" data-provider-id="'+esc(p.id)+'" data-placement="'+placement+'">'+body+'</li>';
  }
  function sorted(items) {
    return state.sort==='name'?[...items].sort((a,b)=>a.name.localeCompare(b.name)):state.sort==='newest'?[...items].sort((a,b)=>A.addedTime(b)-A.addedTime(a)||a.name.localeCompare(b.name)):items;
  }
  const thisWeek = p => A.addedTime(p) >= A.weekStart(Date.now());
  state.arrival = { selectedId: null };
  let arrivalAnimation = null;
  const reduceMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  function arrivalModel(items = A.newItems().filter(matches)) {
    const recent = items.filter(thisWeek), earlier = items.filter(p=>!thisWeek(p));
    const entries = [...recent, ...earlier];
    const selected = entries.find(p=>p.id===state.arrival.selectedId) || entries[0];
    state.arrival.selectedId = selected?.id || null;
    return { recent, earlier, entries, selected };
  }
  function arrivalIndex(key, label, items, selected) {
    return '<div class="arrival-group" data-arrival-group="'+key+'"><h3 id="arrival-'+key+'-title">'+label+' <span>'+items.length+'</span></h3><div class="arrival-scroll" data-arrival-scroll="'+key+'" role="region" aria-labelledby="arrival-'+key+'-title" tabindex="0">'+
      (items.length ? '<ul>'+items.map(p =>
      '<li><button type="button" data-arrival="'+esc(p.id)+'" aria-controls="arrival-preview" aria-pressed="'+(p===selected)+'">'+
      '<span class="arrival-logo"><img src="'+esc(A.logo(p))+'" alt="" width="36" height="36" loading="lazy"><i data-lucide="check"></i></span>'+
      '<span class="arrival-name">'+esc(p.name)+'</span><time datetime="'+esc(A.listingDate(p))+'" title="'+esc(A.listingDate(p))+'" aria-label="'+(p.returnedAt?'Returned ':'Added ')+esc(A.listingDate(p))+'">'+esc(dateLabel({addedAt:A.listingDate(p)}))+'</time></button></li>'
    ).join('')+'</ul>' : '<p class="arrival-empty">'+(key==='week'?'No matching additions this week.':'No earlier additions match.')+'</p>')+'</div></div>';
  }
  function arrivalSection(items) {
    const { recent, earlier, entries, selected } = arrivalModel(items);
    $('[data-new-jump]').hidden = !items.length;
    $('[data-new-label]').textContent = 'Recently Added ('+items.length+')';
    if (!items.length) return '';
    return '<section class="directory-section new-section" id="new-providers" aria-labelledby="new-title" tabindex="-1">'+
      '<div class="arrival-heading"><h2 id="new-title">Recently Added</h2>'+
      '<div class="arrival-controls">'+
      '<span data-arrival-count aria-label="Selected provider position">'+(entries.indexOf(selected)+1)+' / '+entries.length+'</span>'+
      (entries.length>1 ? '<button type="button" class="icon-button" data-arrival-step="-1" aria-controls="arrival-preview" aria-label="Previous provider"><i data-lucide="arrow-left"></i></button>'+
        '<button type="button" class="icon-button" data-arrival-step="1" aria-controls="arrival-preview" aria-label="Next provider"><i data-lucide="arrow-right"></i></button>' : '')+'</div></div>'+
      '<div class="arrival-layout"><ol id="arrival-preview" aria-live="polite" aria-atomic="true">'+cardMarkup(selected,'new')+'</ol>'+
      '<div class="arrival-index" id="arrival-lists">'+arrivalIndex('week','This week',recent,selected)+arrivalIndex('earlier','Earlier',earlier,selected)+'</div></div></section>';
  }
  function arrivalScrollPositions() {
    return new Map($$('[data-arrival-scroll]').map(el=>[el.dataset.arrivalScroll,{top:el.scrollTop,left:el.scrollLeft}]));
  }
  function restoreArrivalScroll(positions) {
    $$('[data-arrival-scroll]').forEach(el=>{
      const position=positions.get(el.dataset.arrivalScroll);
      el.scrollTop=position?.top||0;el.scrollLeft=position?.left||0;
    });
  }
  function selectArrival(index, reveal = true, animate = false) {
    const { entries } = arrivalModel();
    if (!entries.length) return;
    const pos = ((index % entries.length) + entries.length) % entries.length;
    const selected = entries[pos];
    const previous = entries.findIndex(p=>p.id===state.arrival.selectedId);
    arrivalAnimation?.cancel();
    arrivalAnimation = null;
    state.arrival.selectedId = selected.id;
    $('#arrival-preview').innerHTML = cardMarkup(selected,'new');
    $('[data-arrival-count]').textContent = (pos+1)+' / '+entries.length;
    $$('[data-arrival]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.arrival===selected.id)));
    refreshIcons();
    const card = $('#arrival-preview .api-card');
    if (animate && previous !== pos && card?.animate && !reduceMotion()) {
      const direction = pos===0 && previous===entries.length-1 ? 1 : pos===entries.length-1 && previous===0 ? -1 : pos>previous ? 1 : -1;
      arrivalAnimation = card.animate([
        {opacity:.7,transform:'translateX('+direction*12+'px)'},
        {opacity:1,transform:'translateX(0)'}
      ],{duration:220,easing:'cubic-bezier(0.16,1,0.3,1)'});
    }
    if (reveal) revealArrival($('[data-arrival][aria-pressed="true"]'));
  }
  function revealArrival(element) {
    const region = element?.closest('[data-arrival-scroll]');
    if (region) {
      const bounds = region.getBoundingClientRect(), rect = element.getBoundingClientRect();
      if (rect.top < bounds.top+6) region.scrollTop -= bounds.top+6-rect.top;
      else if (rect.bottom > bounds.bottom-6) region.scrollTop += rect.bottom-bounds.bottom+6;
      if (rect.left < bounds.left+6) region.scrollLeft -= bounds.left+6-rect.left;
      else if (rect.right > bounds.right-6) region.scrollLeft += rect.right-bounds.right+6;
    }
  }
  function renderGrid() {
    matchingProviders = new Set(A.providers.filter(p => A.matches(p,state.query,state.quick,state.filters)));
    const positions = arrivalScrollPositions();
    const focused = document.activeElement?.closest('#new-providers') ? document.activeElement : null;
    const focusKey = focused && ['arrival','arrivalStep','provOpen'].find(key=>key in focused.dataset);
    const focusValue = focusKey && focused.dataset[focusKey];
    const force=filtering(), now=Date.now(), fresh=A.newItems(now).filter(matches), spot=A.spotlight(now);
    const pins=A.pins.filter(matches), total=A.providers.filter(matches).length;
    let html=pins.length?'<section class="directory-section pinned-section" aria-labelledby="pinned-title"><div class="section-heading"><div><h2 id="pinned-title">Pinned <span class="section-count">'+pins.length+'</span></h2><p>Selected by the directory owner.</p></div><i data-lucide="pin"></i></div><ol class="api-grid pinned-grid">'+pins.map(p=>cardMarkup(p,'pinned')).join('')+'</ol></section>':'';
    html+=arrivalSection(fresh);
    const present=A.sections.filter(s=>s.items.some(matches));
    const categoryNav=present.length?'<nav class="category-nav" data-category-nav aria-label="Provider categories">'+present.map(s=>'<a class="category-link" href="#category-'+s.key+'" data-category-link="'+s.key+'">'+esc(s.title)+' <span>'+s.items.filter(matches).length+'</span></a>').join('')+'</nav>':'';
    if(!present.some(s=>s.key==='installed')) html+=categoryNav;
    for(const section of present) {
      const items=sorted(section.items.filter(matches));
      const expanded=force||state.expanded.has(section.key), open=force||state.archives.has(section.key);
      const limit=section.key==='installed'?7:6;
      const visible=expanded?items:items.slice(0,limit), panelId='panel-'+section.key;
      html+='<section class="directory-section'+(section.archived?' archive-section':'')+'" id="category-'+section.key+'" data-section="'+section.key+'" aria-labelledby="title-'+section.key+'"><div class="section-heading"><div><h2 id="title-'+section.key+'">'+(section.archived?'<button class="archive-toggle" type="button" data-archive-toggle="'+section.key+'" aria-expanded="'+open+'" aria-controls="'+panelId+'">':'')+esc(section.title)+' <span class="section-count">'+items.length+'</span>'+(section.archived?'<i data-lucide="chevron-down"></i></button>':'')+'</h2><p>'+esc(section.description)+'</p></div>'+
      (!force && !section.archived && items.length>limit?'<button class="section-expand button-secondary" type="button" data-section-expand="'+section.key+'" aria-expanded="'+expanded+'" aria-controls="'+panelId+'">'+(expanded?'Show less':'Show all ('+items.length+')')+'</button>':'')+'</div><div id="'+panelId+'"'+(section.archived&&!open?' hidden':'')+'><ol class="api-grid">'+visible.map(p=>cardMarkup(p)).join('')+'</ol>'+
      (!force&&section.archived&&items.length>limit?'<button class="section-expand button-secondary" type="button" data-section-expand="'+section.key+'" aria-expanded="'+expanded+'" aria-controls="'+panelId+'">'+(expanded?'Show less':'Show all ('+items.length+')')+'</button>':'')+'</div></section>';
      if(section.key==='installed') html+=categoryNav;
      if(section.key==='recurring' && spot && matches(spot)) html+='<section class="directory-section spotlight-section" aria-label="Weekly spotlight"><div class="section-heading"><div><h2>Spotlight this week</h2><p>Successful usage verified · rotates Mondays, Manila time</p></div></div><ol class="api-grid">'+cardMarkup(spot,'spotlight')+'</ol></section>';
    }
    $('[data-provider-grid]').innerHTML=html;
    restoreArrivalScroll(positions);
    $('[data-search-empty]').hidden=!!total;
    $('[data-directory-loading]').hidden=true;
    $('[data-directory-error]').hidden=true;
    $('[data-provider-grid]').setAttribute('aria-busy','false');
    $('[data-results-heading]').textContent=force?'Matching providers':'Explore providers';
    $('[data-results-count]').textContent=total;
    $('[data-search-meta]').textContent=total+' providers'+(force?' matching your search and filters; all matching sections expanded':' in the directory, including collapsed sections');
    $('[data-search-clear]').hidden=!state.query;
    $$('[data-quick-filter]').forEach(b=>b.setAttribute('aria-pressed',String(state.quick.has(b.dataset.quickFilter))));
    const active=A.filters.flatMap(g=>g.options.filter(o=>state.filters[g.key].has(o.value)).map(o=>({...o,group:g.key})));
    $('[data-active-filters]').hidden=!active.length;
    $('[data-active-filters]').innerHTML=active.map(o=>'<button type="button" class="active-filter" data-remove-filter="'+o.group+'" data-filter-value="'+esc(o.value)+'">'+esc(o.label)+'<i data-lucide="x"></i></button>').join('');
    const n=active.length+state.quick.size;
    $('[data-filter-count]').hidden=!n; $('[data-filter-count]').textContent=n;
    $('[data-live-count]').textContent=A.stats.live;
    refreshIcons(); measureSticky();
    if (focusKey) {
      const attribute = 'data-'+focusKey.replace(/[A-Z]/g,char=>'-'+char.toLowerCase());
      const control = $$('['+attribute+']').find(el=>el.dataset[focusKey]===focusValue);
      (control || $('[data-arrival][aria-pressed="true"]') || $('#main-content'))?.focus({preventScroll:true});
    }
  }
  function measureSticky() {
    const nav=$('[data-category-nav]');
    if(!nav?.getBoundingClientRect || !shell.style.setProperty) return;
    const height=nav.getBoundingClientRect().height;
    shell.style.setProperty('--category-height',height+'px');
    shell.classList.toggle('no-sticky',height>window.innerHeight*.25||window.innerHeight<500);
  }
  function resetFilters() { Object.values(state.filters).forEach(set=>set.clear());state.quick.clear();renderFilters();renderGrid(); }

  function closeFilters() {
    if (!document.body.classList.contains('filters-open')) return;
    document.body.classList.remove('filters-open');
    $('[data-filter-backdrop]').hidden = true;
    $('[data-filters-toggle]').setAttribute('aria-expanded','false');
    $$('.topbar,.directory-intro,.directory-main,.footer').forEach(el => el.inert = false);
    sidebar.setAttribute('role','complementary'); sidebar.removeAttribute('aria-modal');
    syncDialogBackground();
    restoreFocus(filterFocus); filterFocus = null;
  }
  function openFilters() {
    closeExo('dismissed', true); closeNotice(); closeModal();
    filterFocus = document.activeElement;
    document.body.classList.add('filters-open');
    $('[data-filter-backdrop]').hidden = false;
    $('[data-filters-toggle]').setAttribute('aria-expanded','true');
    $$('.topbar,.directory-intro,.directory-main,.footer').forEach(el => el.inert = true);
    sidebar.setAttribute('role','dialog'); sidebar.setAttribute('aria-modal','true');
    syncDialogBackground();
    $('[data-filters-close]').focus();
  }
  document.addEventListener('change',event => {
    if (event.target.matches('[data-filter-group]')) {
      const input = event.target, set = state.filters[input.dataset.filterGroup];
      input.checked ? set.add(input.value) : set.delete(input.value); track('filter_toggle',{key:input.dataset.filterGroup,active:input.checked});renderGrid();
    }
    if (event.target.matches('[data-sort-select]')) { state.sort = event.target.value; renderGrid(); }
  });
  let searchFrame = null;
  searchInput.addEventListener('input',() => {
    state.query = searchInput.value.trim();
    if (!window.requestAnimationFrame) { renderGrid(); return; }
    if (searchFrame !== null) window.cancelAnimationFrame(searchFrame);
    searchFrame = window.requestAnimationFrame(() => { searchFrame = null; renderGrid(); });
  });
  document.addEventListener('click',event => {
    const target = event.target;
    const promoOpener = target.closest('[data-exo-open]');
    if (promoOpener) { openExo(false, promoOpener); return; }
    const noticeOpener = target.closest('[data-community-open]');
    if (noticeOpener) {openNotice(false, noticeOpener);return;}
    if (exoIsOpen()) {
      if (target.closest('[data-exo-discover]')) {
        event.preventDefault();
        const main = $('#main-content');
        exoFocus = main;
        closeExo('dismissed', true);
        main.scrollIntoView({block: 'start', behavior: reduceMotion() ? 'instant' : 'smooth'});
      } else if (target.closest('[data-exo-cta]')) closeExo('started');
      else if (target.closest('[data-exo-close]') || target === exo.veil) closeExo();
      return;
    }
    if (noticeIsOpen()) {
      if (target.closest('[data-community-acknowledge]')) closeNotice('acknowledged');
      else if (target.closest('[data-community-close]') || target === community.veil) closeNotice();
      return;
    }
    const action=target.closest('[data-track-action]');
    if(action) {const card=action.closest('[data-provider-id]');track('provider_click',{providerId:action.dataset.trackProvider||card?.dataset.providerId,action:action.dataset.trackAction,placement:action.closest('[data-prov-modal]')?'modal':card?.dataset.placement||'category'});}
    const quick=target.closest('[data-quick-filter]');
    if(quick) {const key=quick.dataset.quickFilter;state.quick.has(key)?state.quick.delete(key):state.quick.add(key);track('filter_toggle',{key,active:state.quick.has(key)});renderGrid();return;}
    const disclosure=target.closest('[data-section-expand], [data-archive-toggle]');
    if(disclosure) {if(filtering()) return;const archive=!!disclosure.dataset.archiveToggle,key=disclosure.dataset.archiveToggle||disclosure.dataset.sectionExpand,set=archive?state.archives:state.expanded;set.has(key)?set.delete(key):set.add(key);track('category_expand',{category:key,expanded:set.has(key)});renderGrid();$(archive?'[data-archive-toggle="'+key+'"]':'[data-section-expand="'+key+'"]')?.focus({preventScroll:true});return;}
    const category=target.closest('[data-category-link]');
    if(category) {shell.classList.add('categories-revealed');track('category_nav',{category:category.dataset.categoryLink});if(['review','disabled'].includes(category.dataset.categoryLink)&&!state.archives.has(category.dataset.categoryLink)) {state.archives.add(category.dataset.categoryLink);renderGrid();}return;}
    const step=target.closest('[data-arrival-step]');
    if(step){selectArrival(arrivalModel().entries.findIndex(p=>p.id===state.arrival.selectedId)+Number(step.dataset.arrivalStep),true,event.detail!==0);return;}
    const choice=target.closest('[data-arrival]');
    if(choice){
      selectArrival(arrivalModel().entries.findIndex(p=>p.id===choice.dataset.arrival),true,event.detail!==0);
      choice.focus({preventScroll:true});
      if (window.innerWidth<=730) {
        const preview=$('#arrival-preview'),bounds=preview.getBoundingClientRect();
        if (bounds.bottom<0 || bounds.top>window.innerHeight) preview.scrollIntoView({block:'nearest',behavior:reduceMotion()?'instant':'smooth'});
      }
      return;
    }
    const opener = target.closest('[data-prov-open]');
    if (opener) {track('provider_click',{providerId:opener.dataset.provOpen,action:'details',placement:opener.closest('[data-provider-id]')?.dataset.placement||'category'}); event.preventDefault(); openProvider(opener.dataset.provOpen); return; }
    if (target.closest('[data-prov-close]') || target === modal.veil) {closeModal();return;}
    if (target.closest('[data-guide-open]')) {openGuide();return;}
    if (target.closest('[data-guide-close]') || target === guide.veil) {closeGuide();return;}
    const copy = target.closest('[data-copy-code]'); if (copy) {copyGuideCode(copy);return;}
    if (target.closest('[data-search-clear]')) {searchInput.value='';state.query='';renderGrid();searchInput.focus();return;}
    if (target.closest('[data-filters-reset]')) {resetFilters();return;}
    if (target.closest('[data-reset-all]')) {state.query='';searchInput.value='';resetFilters();return;}
    const remove = target.closest('[data-remove-filter]');
    if (remove) {state.filters[remove.dataset.removeFilter].delete(remove.dataset.filterValue);renderFilters();renderGrid();return;}
    if (target.closest('[data-filters-toggle]')) {openFilters();return;}
    if (target.closest('[data-filters-close]') || target === $('[data-filter-backdrop]')) {closeFilters();return;}
    const card = target.closest('.api-card');
    if (card && !target.closest('a,button,input,[aria-disabled="true"]')) {track('provider_click',{providerId:card.dataset.providerId,action:'details',placement:card.dataset.placement||'category'});openProvider(card.dataset.providerId);}
  });
  document.addEventListener('keydown',event => {
    if (exoIsOpen()) {
      if (event.key === 'Escape') { event.preventDefault(); closeExo(); }
      else if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') event.preventDefault();
      else trapFocus(event);
      return;
    }
    if(event.target.matches('[data-category-link]') && ['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) {const links=$$('[data-category-link]'),i=links.indexOf(event.target),n=event.key==='Home'?0:event.key==='End'?links.length-1:(i+(event.key==='ArrowRight'?1:-1)+links.length)%links.length;event.preventDefault();links[n].focus();return;}
    if((event.target.matches('[data-arrival]') || event.target.matches('[data-arrival-step]')) && ['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End'].includes(event.key)) {
      event.preventDefault();
      const { entries } = arrivalModel();
      const current=entries.findIndex(p=>p.id===(event.target.dataset.arrival||state.arrival.selectedId));
      selectArrival(event.key==='Home'?0:event.key==='End'?entries.length-1:current+(['ArrowRight','ArrowDown'].includes(event.key)?1:-1));
      if(event.target.dataset.arrival) $('[data-arrival][aria-pressed="true"]')?.focus({preventScroll:true});
      return;
    }
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      if (!noticeIsOpen() && modal.veil.hidden && guide.veil.hidden && !document.body.classList.contains('filters-open')) searchInput.focus();
      return;
    }
    if (event.key === 'Escape') {
      if (noticeIsOpen()) {event.preventDefault();closeNotice();return;}
      if (!guide.veil.hidden) {closeGuide();return;}
      if (!modal.veil.hidden) {closeModal();return;}
      if (document.body.classList.contains('filters-open')) {closeFilters();return;}
      if (event.target === searchInput) {searchInput.value='';state.query='';renderGrid();}
    }
    if (document.body.classList.contains('filters-open') && event.key === 'Tab') {
      const controls=$$('button,input:not([disabled]),a[href]',sidebar).filter(el=>el.offsetParent!==null);
      const first=controls[0],last=controls[controls.length-1];
      if(event.shiftKey && document.activeElement===first){event.preventDefault();last.focus();}
      else if(!event.shiftKey && document.activeElement===last){event.preventDefault();first.focus();}
      return;
    }
    trapFocus(event);
  });
  document.addEventListener('focusin', () => {
    if (exoIsOpen() && !exo.veil.contains(document.activeElement)) exo.title.focus({ preventScroll: true });
    if (noticeIsOpen() && !community.veil.contains(document.activeElement)) community.title.focus({ preventScroll: true });
  });
  document.addEventListener('error',event => {
    const img=event.target;
    if(img instanceof HTMLImageElement && !img.matches('[data-promo-image]') && !img.src.includes('gorouterlogo.png')) img.src='assets/gorouterlogo.png';
  },true);
  window.addEventListener('resize',() => {if(window.innerWidth>730) closeFilters();measureSticky();});
  let timer;
  let nextRefreshAt = Infinity;
  function scheduleRefresh() {
    if(!window.setTimeout) return;
    window.clearTimeout(timer);
    const now=Date.now(), boundaries=[A.weekStart(now)+7*864e5,...A.providers.map(p=>Date.parse(p.verification?.verifiedAt)+30*864e5)].filter(t=>t>now);
    nextRefreshAt=Math.min(...boundaries);
    timer=window.setTimeout(()=>{renderGrid();scheduleRefresh();},Math.min(2147483647,Math.max(1000,nextRefreshAt-now+50)));
  }
  document.addEventListener('visibilitychange',()=>{
    if(document.visibilityState==='visible'){if(Date.now()>=nextRefreshAt)renderGrid();scheduleRefresh();}
  });
  scheduleRefresh();
  window.addEventListener('pageshow',()=>{
    const query=searchInput.value.trim();
    if (state.query!==query) {state.query=query;renderGrid();}
  });
  window.Views={openProvider,closeModal,openNotice,closeNotice,closeFilters,openExo,closeExo,state,renderGrid,cardMarkup,ready:false};
  renderFilters();renderGrid();
  window.Views.ready=true;
  $$('[data-community-open]').forEach(opener => { opener.hidden = false; });
  $$('[data-exo-open]').forEach(opener => { opener.hidden = false; });
})();
