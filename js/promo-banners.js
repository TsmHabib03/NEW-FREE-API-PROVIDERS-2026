/* Banner composition only. The shared campaign controller owns every popup state. */
(() => {
  'use strict';
  const header = document.querySelector('[data-gridbot-banner]');
  const footer = document.querySelector('[data-gridbot-feature]');
  const arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10"/></svg>';
  const trigger = 'type="button" data-gridbot-open aria-haspopup="dialog" aria-controls="gridbot-spotlight"';
  const logos = {
    gridbot: { name: 'GridBot PH', path: 'assets/gridbot/gridbot-original.png' },
    emotradex: { name: 'EmotradeX', path: 'assets/promos/emotradex-logo.webp' }
  };
  const badge = (brand, placement) => {
    const logo = logos[brand];
    return '<button ' + trigger + ' class="promo-brand promo-brand--' + brand + ' promo-brand--' + placement + '" aria-label="View both promos, including ' + logo.name + '">' +
      '<img data-gridbot-art src="' + logo.path + '" alt="" width="160" height="160" decoding="async"' + (placement === 'footer' ? ' loading="lazy"' : '') + '><span>' + logo.name + '</span></button>';
  };
  if (header) header.innerHTML = '<aside class="promo-header gridbot-campaign" aria-labelledby="promo-header-title">' +
    '<div class="promo-header-copy"><p class="promo-header-label">FEATURED PROMOS</p><h2 id="promo-header-title">Two platforms.<span class="promo-header-second"> A closer look.</span></h2>' +
    '<button ' + trigger + ' class="promo-open promo-open--header">View Both Promos ' + arrow + '</button></div>' +
    '<div class="promo-header-brands">' + badge('gridbot', 'header') + badge('emotradex', 'header') + '</div></aside>' +
    '<p class="promo-banner-disclosure">Independent promotional platforms · Advertised earnings and payouts are unverified · Financial loss is possible.</p>';
  if (footer) footer.innerHTML = '<section class="promo-footer gridbot-campaign" aria-labelledby="promo-footer-title">' +
    badge('gridbot', 'footer') + '<div class="promo-footer-copy"><h2 id="promo-footer-title">Explore Our Featured<span class="promo-footer-second"> Tools &amp; Promos</span></h2>' +
    '<p>Discover curated bots and independent partner platforms in one place.</p><button ' + trigger + ' class="promo-open promo-open--footer">Explore Promos ' + arrow + '</button></div>' + badge('emotradex', 'footer') + '</section>' +
    '<div class="promo-footer-disclosures"><p><strong>GridBot PH.</strong> Earnings and payouts are unverified. Returns are not guaranteed; participation may result in financial loss. Referral link · API Hub may receive a commission.</p>' +
    '<p><strong>EmotradeX.</strong> EmotradeX is an independently operated third-party platform and is not owned or operated by API Hub. Advertised earnings and payout claims have not been independently verified. Returns are not guaranteed, and participation may result in financial loss. The platform states that activation prices are not returned separately. Review the platform\'s terms and regulatory status before participating.</p>' +
    '<p>This is an independent referral promotion. API Hub may receive a commission or referral benefit from qualifying registrations.</p></div>';
})();
