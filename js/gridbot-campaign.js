/* Shared independent promotions; never participates in provider discovery. */
(() => {
  'use strict';
  if (typeof HTMLDialogElement === 'undefined') return;
  const campaign = Object.freeze({
    artwork: 'assets/gridbot/gridbot-original.png',
    original: 'assets/gridbot/gridbot-original.png',
    url: 'https://grid-earn.com/register?code=3A95MA',
    disclosure: "GridBot PH operates independently. Its advertised earnings and payout claims haven't been verified by API Hub. Returns aren't guaranteed, and funds are at risk. Review GridBot's current terms before adding funds. API Hub may earn a commission from qualifying registrations through this referral link."
  });
  const emotradex = Object.freeze({
    artwork: 'assets/promos/emotradex-logo.webp',
    url: 'https://emotradexph.com/signup?ref=F6TEN6VE',
    disclosure: "EmotradeX is an independently operated third-party platform and is not owned or operated by API Hub. Advertised earnings and payout claims have not been independently verified. Returns are not guaranteed, and participation may result in financial loss. The platform states that activation prices are not returned separately. Review the platform's terms and regulatory status before participating.",
    referral: 'This is an independent referral promotion. API Hub may receive a commission or referral benefit from qualifying registrations.'
  });
  const arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10"/></svg>';
  const turn = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 10a8 8 0 1 1 1 8M4 4v6h6"/></svg>';
  const gridRisk = 'Earnings and payouts are unverified. Returns are not guaranteed; participation may result in financial loss.';
  const gridReferral = 'Referral link - API Hub may receive a commission.';
  const data = [
    {id:'gridbot',brand:'GridBot PH',title:'Meet GridBot PH',description:'Explore a different kind of automated earning platform.',logo:campaign.artwork,qr:'assets/promos/gridbot-qr.png',url:campaign.url,
      facts:'<li>Bot-based packages</li><li>Mobile dashboard access</li><li>Referral opportunities</li>',
      information:'Explore the bot-based packages, dashboard features and referral opportunities advertised by GridBot PH.',risk:gridRisk,referral:gridReferral,disclosure:campaign.disclosure,action:'Explore GridBot'},
    {id:'emotradex',brand:'EmotradeX',title:'Meet Your Robot Fleet.',description:'Discover EmotradeX, a platform featuring eight automated robot options across Starter, Advanced, and Premium tiers.',logo:emotradex.artwork,qr:'assets/promos/emotradex-qr.png',url:emotradex.url,
      facts:'<li>Eight robot options; three categories</li><li>Advertised 200-day activation plans</li><li>Operator-advertised daily payouts</li><li>Advertised &#8369;50 welcome bonus</li>',
      information:'Platform-provided categories: Starter: Sprout. Advanced: Radar, Zippy, Forge, Volt. Premium: Nova, Titan, Admiral. These are platform claims, not independently verified performance.',risk:emotradex.disclosure,referral:emotradex.referral,action:'Explore EmotradeX'}
  ];
  const card = p => '<article class="promo-card promo-card-'+p.id+'" data-promo-card="'+p.id+'" aria-label="'+p.brand+' promotion">' +
    '<div class="promo-flipper"><div class="promo-face promo-front" data-promo-face="front">' +
    '<button type="button" class="promo-front-open" data-promo-flip="'+p.id+'" aria-expanded="false" aria-controls="'+p.id+'-details" aria-label="Read '+p.brand+' details and financial disclosures">' +
    '<span class="promo-card-brand">'+p.brand+'<span>Independent promotion</span></span>' +
    '<span class="promo-artwork"><img data-gridbot-art src="'+p.logo+'" alt="" width="180" height="180" decoding="async"></span>' +
    '<span class="promo-front-title" role="heading" aria-level="2" id="'+p.id+'-title">'+p.title+'</span>' +
    '<span class="promo-description">'+p.description+'</span>' +
    '<span class="promo-flip-hint">'+turn+' Click for details &amp; disclosures</span></button>' +
    '<p class="promo-front-risk">Unverified earnings · Financial loss is possible.</p></div>' +
    '<section class="promo-face promo-back" data-promo-face="back" id="'+p.id+'-details" inert aria-hidden="true" aria-label="'+p.brand+' details">' +
    '<div class="promo-back-scroll" tabindex="0" role="region" aria-label="'+p.brand+' platform information and disclosures">' +
    '<div class="promo-back-heading"><h2>'+p.brand+'</h2><button type="button" class="promo-flip-back" data-promo-flip="'+p.id+'" aria-label="Turn '+p.brand+' card back to front">'+turn+' Back</button></div>' +
    '<p class="promo-information">'+p.information+'</p><ul class="promo-highlights">'+p.facts+'</ul>' +
    '<div class="promo-disclosures"><h3>Before you participate</h3><p '+(p.id==='gridbot'?'id="gridbot-risk"':'')+'>'+p.risk+'</p><p class="promo-referral">'+p.referral+'</p>' +
    (p.disclosure?'<p class="promo-full-disclosure">'+p.disclosure+'</p>':'')+'</div>' +
    '<div class="promo-registration"><img class="promo-qr" src="'+p.qr+'" width="104" height="104" alt="'+p.brand+' registration QR code supplied by the promoter" decoding="async"><p>Scan to explore<br><span>Platform registration</span></p></div>' +
    '<a class="promo-explore '+(p.id==='gridbot'?'gridbot-explore gridbot-modal-cta':'emotradex-modal-cta')+'" href="'+p.url+'" target="_blank" rel="noopener noreferrer sponsored">'+p.action+' '+arrow+'</a></div></section></div></article>';
  const dialog = document.createElement('dialog');
  dialog.className = 'gridbot-dialog gridbot-campaign dual-promo-dialog';
  dialog.id = 'gridbot-spotlight';
  dialog.setAttribute('aria-label','Featured independent promotions: GridBot PH and EmotradeX');
  dialog.innerHTML = '<div class="dual-promo-shell"><button type="button" class="gridbot-close" data-gridbot-close aria-label="Close featured promotions"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button>' +
    '<div class="dual-promo-cards">'+data.map(card).join('')+'</div>' +
    '</div>';
  document.body.append(dialog);
  let returnFocus=null, autoHandled=false, autoTimer, previousOverflow='', backdropPress=false;
  function setFlip(element, flipped, focus=false) {
    element.classList.toggle('is-flipped',flipped);
    const front=element.querySelector('[data-promo-face="front"]'),back=element.querySelector('[data-promo-face="back"]');
    front.inert=flipped; back.inert=!flipped;
    front.setAttribute('aria-hidden',String(flipped));back.setAttribute('aria-hidden',String(!flipped));
    const trigger=front.querySelector('[data-promo-flip]');trigger.setAttribute('aria-expanded',String(flipped));
    if(flipped) back.querySelector('.promo-back-scroll').scrollTop=0;
    if(focus) (flipped?back.querySelector('[data-promo-flip]'):trigger).focus({preventScroll:true});
  }
  function reset() { dialog.querySelectorAll('[data-promo-card]').forEach(el=>setFlip(el,false)); }
  function cancelAutomatic() { autoHandled=true; window.clearTimeout(autoTimer); }
  function close() {
    if(!dialog.open)return;
    reset();dialog.close();
  }
  function open(opener) {
    cancelAutomatic();
    if(dialog.open)return;
    window.Views?.closeNotice?.();window.Views?.closeRoutix?.('dismissed',true);window.Views?.closeModal?.();window.Views?.closeFilters?.();
    returnFocus=opener&&typeof opener.focus==='function'?opener:document.querySelector('[data-gridbot-open]');
    reset();
    previousOverflow=document.body.style.overflow;
    dialog.showModal();document.body.style.overflow='hidden';document.body.classList.add('gridbot-open');dialog.scrollTop=0;
    dialog.querySelector('[data-gridbot-close]').focus({preventScroll:true});
  }
  dialog.addEventListener('close',()=>{
    reset();document.body.style.overflow=previousOverflow;document.body.classList.remove('gridbot-open');
    if(returnFocus?.isConnected&&!document.querySelector('.prov-veil:not([hidden]),.community-veil:not([hidden]),[data-routix-modal]:not([hidden])'))returnFocus.focus({preventScroll:true});
    returnFocus=null;
  });
  dialog.addEventListener('cancel',event=>{event.preventDefault();close();});
  dialog.addEventListener('pointerdown',event=>{backdropPress=event.target===dialog||event.target.classList.contains('dual-promo-shell');});
  dialog.addEventListener('click',event=>{
    if((event.target===dialog||event.target.classList.contains('dual-promo-shell'))&&backdropPress)close();
    backdropPress=false;
    const flip=event.target.closest('[data-promo-flip]');
    if(flip){const element=flip.closest('[data-promo-card]');setFlip(element,!element.classList.contains('is-flipped'),true);}
  });
  dialog.querySelector('[data-gridbot-close]').addEventListener('click',close);
  document.addEventListener('click',event=>{
    const trigger=event.target.closest('[data-gridbot-open],[data-promos-open]');
    if(!trigger)return;
    event.preventDefault();open(trigger);
  });
  document.addEventListener('keydown',event=>{
    if(!dialog.open)return;
    if(event.key==='Escape'){event.preventDefault();close();}
    else if(event.key==='Tab'){
      const controls=[...dialog.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),[tabindex="0"]')].filter(el=>!el.closest('[inert]')&&el.getClientRects().length);
      const first=controls[0],last=controls.at(-1),outside=!controls.includes(document.activeElement);
      if(event.shiftKey&&(document.activeElement===first||outside)){event.preventDefault();last?.focus();}
      else if(!event.shiftKey&&(document.activeElement===last||outside)){event.preventDefault();first?.focus();}
    }
    event.stopImmediatePropagation();
  },true);
  document.addEventListener('error',event=>{
    const img=event.target;
    if(img instanceof HTMLImageElement&&img.matches('[data-gridbot-art]'))img.hidden=true;
  },true);
  function scheduleAutomatic(){
    if(autoHandled)return;
    autoTimer=window.setTimeout(()=>{
      if(autoHandled)return;
      if(document.querySelector('.prov-veil:not([hidden]),.community-veil:not([hidden]),[data-routix-modal]:not([hidden])')||document.body.classList.contains('filters-open')){autoHandled=true;return;}
      open(null);
    },document.body.classList.contains('page-docs')?650:180);
  }
  window.GridBotCampaign=Object.freeze({config:campaign,emotradex,open,close,cancelAutomatic,isOpen:()=>dialog.open,ready:true});
  window.FeaturedPromos=window.GridBotCampaign;
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',scheduleAutomatic,{once:true});else scheduleAutomatic();
  window.addEventListener('pageshow',event=>{if(event.persisted){autoHandled=false;scheduleAutomatic();}});
})();
