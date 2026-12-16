/* Independent promotion; never participates in provider discovery state. */
(() => {
  'use strict';
  const bannerHost = document.querySelector('[data-gridbot-banner]');
  const featureHost = document.querySelector('[data-gridbot-feature]');
  if (!bannerHost || !featureHost || typeof HTMLDialogElement === 'undefined') return;
  const campaign = Object.freeze({
    // Replace ONLY this path with the final approved 3D PNG. Preserve the original.
    artwork: 'assets/gridbot/gridbot-original.png',
    original: 'assets/gridbot/gridbot-original.png',
    url: 'https://grid-earn.com/register?code=3A95MA',
    disclosure: 'GridBot PH is an independently operated platform. Advertised earnings and payout claims have not been independently verified. Actual returns are not guaranteed, and participation may result in financial loss. Review the platform\'s terms before depositing funds. This is a referral link, and API Hub may receive a commission from qualifying registrations.'
  });
  const arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>';
  const external = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10"/></svg>';
  const artwork = placement => '<img data-gridbot-art src="' + campaign.artwork + '" alt="" width="512" height="512" decoding="async" class="gridbot-art gridbot-art-' + placement + '">';
  const explore = className => '<a class="gridbot-explore ' + className + '" href="' + campaign.url + '" target="_blank" rel="noopener noreferrer sponsored" aria-label="Explore GridBot (opens in a new tab)">Explore GridBot ' + external + '</a>';
  bannerHost.innerHTML = '<aside class="gridbot-banner gridbot-campaign" aria-label="GridBot PH referral promotion">' +
    '<div class="gridbot-banner-copy"><span class="gridbot-label">BOT SPOTLIGHT</span><h2>Meet GridBot PH</h2>' +
    '<div class="gridbot-banner-actions">' + explore('gridbot-banner-cta') + '<button type="button" data-gridbot-open>Learn More ' + arrow + '</button></div></div>' +
    '<div class="gridbot-banner-visual" aria-hidden="true">' + artwork('banner') + '<span class="gridbot-glint"></span></div></aside>' +
    '<p class="gridbot-banner-note">Referral promotion · Earnings and payouts unverified · Financial loss is possible.</p>';
  featureHost.innerHTML = '<section class="gridbot-feature gridbot-campaign" aria-labelledby="gridbot-feature-title">' +
    '<div class="gridbot-feature-visual" aria-hidden="true">' + artwork('feature') + '</div>' +
    '<div class="gridbot-feature-copy"><span class="gridbot-label">BOT SPOTLIGHT · INDEPENDENT PROMOTION</span>' +
    '<h2 id="gridbot-feature-title">A different kind of automation.</h2><p>Explore GridBot PH, a mobile-accessible platform with bot-based earning packages and referral opportunities.</p>' +
    '<p class="gridbot-feature-category">Promotional bot/platform · Earnings and payouts unverified</p>' +
    '<div class="gridbot-feature-actions">' + explore('gridbot-feature-cta') + '<button type="button" data-gridbot-open>Learn More ' + arrow + '</button></div>' +
    '<details class="gridbot-feature-disclosure"><summary>Financial risk &amp; referral disclosure</summary><p>' + campaign.disclosure + '</p></details></div></section>';
  const dialog = document.createElement('dialog');
  dialog.className = 'gridbot-dialog gridbot-campaign';
  dialog.id = 'gridbot-spotlight';
  dialog.setAttribute('aria-labelledby', 'gridbot-title');
  dialog.setAttribute('aria-describedby', 'gridbot-description gridbot-risk');
  dialog.innerHTML = '<div class="gridbot-ticket"><div class="gridbot-ticket-main">' +
    '<div class="gridbot-ticket-header"><span class="gridbot-label">BOT SPOTLIGHT</span><button type="button" class="gridbot-close" data-gridbot-close aria-label="Close GridBot promotion"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button></div>' +
    '<div class="gridbot-ticket-visual" aria-hidden="true">' + artwork('modal') + '<span class="gridbot-confetti confetti-one"></span><span class="gridbot-confetti confetti-two"></span><span class="gridbot-confetti confetti-three"></span><span class="gridbot-confetti confetti-four"></span></div>' +
    '<div class="gridbot-ticket-copy"><p class="gridbot-platform-label">Independent bot/platform promotion</p><h2 id="gridbot-title" tabindex="-1">Meet GridBot PH</h2>' +
    '<p id="gridbot-description">Explore a different kind of automated earning platform.</p>' + explore('gridbot-modal-cta') +
    '<button type="button" class="gridbot-learn" data-gridbot-learn aria-expanded="false" aria-controls="gridbot-details">Learn More ' + arrow + '</button></div></div>' +
    '<div class="gridbot-perforation" aria-hidden="true"></div><div class="gridbot-ticket-stub">' +
    '<p class="gridbot-stub-title">Before you explore</p><p id="gridbot-risk">Earnings and payouts are unverified. Returns are not guaranteed; participation may result in financial loss.</p>' +
    '<p class="gridbot-referral-note">Referral link · API Hub may receive a commission.</p>' +
    '<div id="gridbot-details" class="gridbot-details" hidden><h3>Explore the platform</h3>' +
    '<p>Discover GridBot PH, a mobile-accessible platform featuring bot-based earning packages, automated dashboard activity, advertised daily payouts, and referral opportunities.</p>' +
    '<p>Explore its features, available packages, and referral program.</p>' +
    '<ul><li>Automated bot-themed dashboard</li><li>Multiple advertised earning packages</li><li>Daily payout features (advertised)</li><li>Referral commission opportunities</li><li>Mobile-friendly platform</li></ul>' +
    '<h3>Financial risk &amp; referral disclosure</h3><p>' + campaign.disclosure + '</p></div></div></div>';
  document.body.append(dialog);
  const title = dialog.querySelector('#gridbot-title');
  const details = dialog.querySelector('#gridbot-details');
  const learn = dialog.querySelector('[data-gridbot-learn]');
  let returnFocus = null, autoHandled = false, autoTimer, previousOverflow = '', backdropPress = false;
  function setDetails(expanded) {
    details.hidden = !expanded;
    learn.setAttribute('aria-expanded', String(expanded));
    learn.innerHTML = (expanded ? 'Show Less ' : 'Learn More ') + arrow;
  }
  function close() { if (dialog.open) dialog.close(); }
  function cancelAutomatic() { autoHandled = true; window.clearTimeout(autoTimer); }
  function open(opener, expanded = false) {
    cancelAutomatic();
    if (dialog.open) { setDetails(expanded); return; }
    window.Views?.closeNotice?.();
    window.Views?.closeRoutix?.('dismissed', true);
    window.Views?.closeModal?.();
    window.Views?.closeFilters?.();
    returnFocus = opener || bannerHost.querySelector('[data-gridbot-open]');
    setDetails(expanded);
    previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    document.body.classList.add('gridbot-open');
    dialog.scrollTop = 0;
    title.focus({ preventScroll: true });
  }
  dialog.addEventListener('close', () => {
    document.body.style.overflow = previousOverflow;
    document.body.classList.remove('gridbot-open');
    if (returnFocus?.isConnected && !document.querySelector('.prov-veil:not([hidden]),.community-veil:not([hidden]),[data-routix-modal]:not([hidden])')) returnFocus.focus({ preventScroll: true });
    returnFocus = null;
  });
  dialog.addEventListener('cancel', event => { event.preventDefault(); close(); });
  dialog.addEventListener('pointerdown', event => { backdropPress = event.target === dialog; });
  dialog.addEventListener('click', event => { if (event.target === dialog && backdropPress) close(); backdropPress = false; });
  dialog.querySelector('[data-gridbot-close]').addEventListener('click', close);
  learn.addEventListener('click', () => setDetails(details.hidden));
  document.querySelectorAll('[data-gridbot-open]').forEach(button => {
    button.setAttribute('aria-haspopup', 'dialog');
    button.setAttribute('aria-controls', dialog.id);
    button.addEventListener('click', () => open(button, true));
  });
  document.querySelectorAll('[data-gridbot-art]').forEach(img => img.addEventListener('error', () => {
    if (!img.src.endsWith(campaign.original)) img.src = campaign.original;
    else img.hidden = true;
  }));
  document.addEventListener('keydown', event => {
    if (!dialog.open) return;
    if (event.key === 'Escape') { event.preventDefault(); close(); }
    else if (event.key === 'Tab') {
      const controls = [...dialog.querySelectorAll('a[href],button:not([disabled])')].filter(el => el.getClientRects().length);
      const first = controls[0], last = controls[controls.length - 1];
      const outside = !controls.includes(document.activeElement);
      if (event.shiftKey && (document.activeElement === first || outside)) { event.preventDefault(); last?.focus(); }
      else if (!event.shiftKey && (document.activeElement === last || outside)) { event.preventDefault(); first?.focus(); }
    }
    event.stopImmediatePropagation();
  }, true);
  function scheduleAutomatic() {
    if (autoHandled) return;
    autoTimer = window.setTimeout(() => {
      if (autoHandled) return;
      if (document.querySelector('.prov-veil:not([hidden]),.community-veil:not([hidden]),[data-routix-modal]:not([hidden])') || document.body.classList.contains('filters-open')) {
        autoHandled = true;
        return;
      }
      open(null);
    }, document.body.classList.contains('page-docs') ? 650 : 180);
  }
  window.GridBotCampaign = Object.freeze({ config: campaign, open, close, cancelAutomatic, isOpen: () => dialog.open, ready: true });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', scheduleAutomatic, { once: true });
  else scheduleAutomatic();
  window.addEventListener('pageshow', event => { if (event.persisted) { autoHandled = false; scheduleAutomatic(); } });
})();
