# Featured promotions implementation

The directory homepage and setup guide share two independent promotional banners and a native dual-card dialog. The presentation is implemented in `js/promo-banners.js` and `css/promo-banners.css`; dialog content, state, and styling live in `js/gridbot-campaign.js` and `css/gridbot-campaign.css`. Both pages load the same modules.

## Placement and content

- `index.html`: banner above discovery controls; featured section in the footer.
- `setup.html`: banner at the start of the guide and featured section before the footer.
- The dialog presents GridBot PH and EmotradeX as independent third-party promotions. Each card flips to platform-provided information, highlights, risk and referral disclosures, a QR code, and its own registration link.
- Banner brands and calls to action open the same dialog. The banners remain outside provider records, counts, search, filters, and provider analytics.
- The site uses the supplied original logos; no 3D artwork was generated. No image-generation API is called by the site.

## Interaction and safeguards

Each page schedules one automatic opening after DOM readiness (180ms on the directory; 650ms on the guide). Dismissal is limited to the current page view, so a new visit or reload opens the dialog again. Search, filters, theme changes, and provider rerenders do not reopen it; an explicit site dialog or filter interaction before its timer fires cancels the queued popup.

The native dialog traps focus, prevents background interaction, locks body scrolling, and supports Escape, close-button, and backdrop dismissal. Closing restores focus to the opener. Card flips update `aria-expanded`, `aria-hidden`, and `inert`; back content remains scrollable on narrow or short viewports. Motion honors reduced-motion preferences.

The links are `https://grid-earn.com/register?code=3A95MA` and `https://emotradexph.com/signup?ref=F6TEN6VE`; both open in a new tab with `noopener noreferrer sponsored`. Claims are presented as platform-provided and unverified, with financial-risk and referral disclosures visible on the cards.

## Verification

The repository test suite runs with `npm test`. The real-browser campaign checks cover desktop and mobile layouts on both pages, automatic opening and page-view dismissal, reload behavior, focus and card-flip states, asset loading, exact referral destinations, no horizontal overflow, provider-directory isolation, and cancellation when another site surface is used first.

Run them with an installed Playwright package (no application dependency is added):

```powershell
node tests/gridbot-browser.cjs <absolute-path-to-playwright-package>
```

Registration links are inspected but never followed by the browser test. Screenshots and the verification record are written under `.impeccable/review/gridbot/`.
