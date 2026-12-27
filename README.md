# API-HUB

Primary public address: **https://api-hub-2026.tsmhabib03.workers.dev/**.

Alternative mirror: **https://new-free-api-providers-2026.vercel.app/**. Keep Vercel available if the primary address becomes inaccessible. Use the Workers address when sharing the site; both deployments identify it as the canonical location. Browser and social-preview titles use **API-HUB** (and **API-HUB | Setup guides** on the guides page).

A static API directory for developers using Claude Code, Codex CLI, and compatible clients. Search providers or documented models, combine checkbox filters, and inspect a provider before following its sign-up link.

## Run locally

Serve the project folder with any static HTTP server:

```powershell
python -m http.server 8080
```

Visit http://localhost:8080. No backend or API key is required to browse. The site does not collect or store API keys.

## Structure

- index.html: directory workspace, filters, shared details modal, MuseAI claim guide, and community notice.
- css/directory.css: responsive directory and modal styles, light/dark themes, warm hover/focus glow.
- js/providers.js: provider records and exact referral/sign-up URLs shared with setup.html.
- js/adapters.js: documented metadata, collections, filters, optional features and metrics.
- js/views.js: search/filter state, cards, dynamic modal, endpoint actions, focus management, and guide copying.
- js/icons.js: bundled SVG icon set.
- js/theme.js: persisted directory theme.
- js/analytics.js and api/events.js: anonymous click events and Vercel receiver.
- assets/gorouterlogo.png: existing site favicon and brand mark, reused by the community notice.
- setup.html and its existing CSS/scripts: client setup documentation.

## Provider metadata

Existing provider records remain the source of truth. Optional fields can add new categories, documented auth methods, feature data, and published metrics:

The directory contains 96 providers. The pinned lineup starts PixRouter, highlighted Jarvis AI, and ChatflowsAI, followed by XingChiAPI, OmniAI and AgentRouter. RoutixAI remains searchable in More API gateways, while FreeGG remains in Paid / unconfirmed. Jarvis shows its maintenance status, with its next model update TBA for January 2027. ChatflowsAI carries an owner-reported currently-working GPT 6.3 Astra label; inference has not been independently tested. OmniAI uses a full-width violet strip with $1,000 Astra & Sol credits and a separated $288 daily rewards line. Token Forge remains searchable in More gateways. TokenFuture.si and A6API appear in Recently Added using only their supplied signup links; their descriptions and capability claims are owner-supplied and unverified. On narrow screens the cards stack in that order. A single card in the last row of a grid spans the available width. ArtBloom and HCNsec are in the Disabled archive. Click a card or activate its title with the keyboard to open its details. The single **Get Started** link opens the provider directly. PixRouter carries **Image Generation**, with no confirmed free-credit claim. Token Forge carries **Starter credit (amount not confirmed)**. AgentRouter lists exactly `gpt-6-astra`, `gpt-6.1-sol`, and `gpt-5.6-sol`.

Non-pinned providers follow dated public evidence and service categories. **Install needed** shows seven cards by default. Other sections show up to six before **Show all (N)**. **Needs review** and **Disabled** start collapsed. Search covers every record, including section tails and archives; search and quick filters expand matching sections. Installed tools appear as **Utim -> Qoder -> ZCode -> FREE-PI -> OmniRush (Unverified) -> MarsAI -> Qronos**. Helyx remains archived with signup disabled.

**Recently Added** opens from the shortcut near the page heading. Select a provider or use the previous and next buttons to update its featured card. The list groups providers by week, starting Monday in Manila. Featured returning providers use their return dates here and retain their original addition dates in the details view. Sub2API, 12ZX API公益站 and Adaption are newly featured. Sub2API describes subscription-to-API access with upstream routing and session persistence; Claude, GPT, Gemini and Antigravity are listed, but model availability and free terms are unverified. 12ZX is described as an OpenAI-compatible AI gateway; Adaption is a custom training platform, and its supplied performance figures remain unverified. Anytoken is also shown here as an owner-submitted listing marked **Needs review**, not as an independently checked site or offer. When fewer than five priority picks qualify, eligible records fill the remaining places newest first. Other providers stay accessible through category browsing and search. Venice retains its free chat allowance and credit-based developer API listing. Ordinary listings require a dated **Checked** record with evidence of a live site, signup, and public terms. RoutixAI, Patchbay, OpenMinds 公益站, WindFlow API, TurboRouter, OmniAi and FreeGG qualify through dated research on their public account paths. Each featured card states **Not tested for inference**. The weekly Manila-time **Spotlight** requires recent successful account and inference evidence and appears when a provider qualifies. Same-software observations appear only in details and do not affect ranking.

**Meet Exo Switch** in the introduction and footer opens one optional spotlight for [Exortal’s project](https://github.com/Exortal/exo-switch). Routing loads when the dialog opens. Usage loads when selected. Left and Right move focus between tabs, and Enter or Space selects a preview. View larger opens the current crop in a new tab. Discover AI Providers returns to the filtered directory. Dismissal uses its own guarded storage key, `aip2026.exo-switch`. RoutixAI remains a separate directory listing with its original links.

AetherAI and Byesu API retain their exact referral links `https://aether.cesiummc.space/sign-up?aff=XfVv` and `https://byesu.com/sign-up?aff=CCci`, with **Referral** badges. FreeGG and XingChiAPI also disclose referral destinations. AetherAI reuses the GoRouter logo; Byesu uses `assets/byesu-logo.jpg`. EMTF's destination now uses the `.site` migration explicitly published by its old domain, preserving `aff=EAWX`.

The November 17 recheck leaves **Needs review: 2** (GeminiAPI's unfinished-service announcement and fxqidian's conflicting signup evidence). FreeGG is in Paid / unconfirmed; EMTF and FreeModel.dev are also in Paid / unconfirmed, and Buds AI is Disabled following HTTP 530 tunnel failures. Current provider-listed catalogs contain 8 AetherAI, 17 EMTF and 18 fxqidian IDs; no inference or model authenticity is claimed.

Directory and setup controls use at least 44px touch areas. Category columns follow usable width, New cards fit narrow strips, long labels wrap, and dialogs/drawers scroll within safe-area-aware viewport bounds.

Provider dialogs show identical description, offer and warning text once. Distinct offers and warnings remain visible; a warning matching the description keeps its warning styling in that paragraph.

See [the research report](PROVIDER-RESEARCH-2026-11-16.md), [actual-build order diff](PROVIDER-ORDER-DIFF.md), and [preview review and screenshots](PROVIDER-PREVIEW-REVIEW.md). Public-page checks do not establish model authenticity, inference quality, or continuous availability.

Zurelay documents prepaid API access with OpenAI/Anthropic endpoints; no free credits or referral bonus amounts are assumed. Qoder is a coding platform with IDE, CLI and JetBrains tools, so its primary action reads **Open activities** and its Docs link opens its own documentation. Referral offers and eligibility belong to the provider's current activities page. Optional `featured` metadata controls border highlighting; `actionLabel` and `productFeatures` control the action and product details without changing the exact outbound URLs.

```js
{
  category: ['Weather', 'Finance'],
  authType: ['api-key'], // api-key, oauth, none, unknown
  docsUrl: 'https://provider.example/docs',
  dataFormat: 'JSON',
  rateLimit: '120 requests/min',
  metrics: {
    requestsPerMinute: 120,
    latencyMs: 85,
    uptimePercent: 99.9
  }
}
```

This example describes the schema; it is not a live provider or measured telemetry. Metrics accept finite nonnegative numbers, with uptime limited to 100. Missing or invalid values show **Not listed**. Other unpublished features show **Not documented**. The existing AI directory defaults category to AI; OAuth and No Auth require explicit metadata.

Checkbox options use OR within each group and AND across groups. Search, collections, and sort combine with the chosen filters.

Provider cards have one **Get Started** action, using the provider's exact url for signup, installation, or resource access and preserving referral parameters. The title and card body retain access to the existing provider dialog. Documentation in provider details uses docsUrl, then guide; missing URLs and retired setup.html links omit the documentation action and show a missing-documentation note. Homepage Setup guides links have been removed. **Install needed** appears directly below **Recently Added**, before category navigation; when no additions qualify, installed tools follow Pinned. Offline (status off) providers stay visible with Get Started disabled; restricted and login-issue providers retain links and show their caveats.

The recent browser keeps **This week** and **Earlier** beside a selected provider preview. Each provider has a compact rectangular tile with a logo, name, date and visible border at rest. Hover changes its background and border; selection adds a checkmark and accent outline. Arrow keys, Home and End move the selection and reveal it within the list. Selection updates the featured card on every screen size. Provider cards use 12px corners, while tiles, logos and ordinary actions use 8px corners. Narrow screens stack the preview and groups.

On phones up to 730px, each date group becomes an independent horizontal swipe row with scroll snapping and a partial next tile indicating more picks. The featured card uses compact spacing and a 48px Get Started action. Selecting a tile reveals it within its row and brings an offscreen preview back into view. Vertical page scrolling remains available, and horizontal positions survive rerenders.

Pointer/touch provider selection uses an interruptible 220ms directional card transition; keyboard selection stays immediate. Buttons have short press feedback, and desktop actions have subtle hover movement. Reduced motion removes spatial transitions and preserves color/selection feedback. No new autoplay loop, animation library or provider data was added.

Bookmarks and the Saved view have been removed. The directory does not read or write the retired bookmark preference. Theme and community-notice preferences retain their behavior.

The directory uses ordered static scripts rather than framework hydration or remote provider fetching. A loading status appears before initialization. Missing data or a failed critical script exposes **Reload directory** instead of an incorrect empty-search message. Empty results appear only after a successful render with no matching providers. Optional icon failure cannot block cards. Browser-restored search text is synchronized on initialization and `pageshow`.

## Community awareness notice

The homepage opens without popups. The **Community notice** buttons near the directory introduction and in the footer open the notice. The latest approved reference replaces the three-card design with a rounded, 410px vertical card: an orange/coral, lavender and beige rectangular mosaic header, the existing circular site favicon, a solid reading surface with three levels of DM Sans typography, and one full-width **Acknowledge & Continue** button. A slow, continuous opacity crossfade changes the header palette without moving the pixel edges. Reduced motion disables it; light/dark and forced-color styles remain scoped to the notice. The whole card scrolls on small or short viewports, with safe-area padding.

The notice records acknowledgment or dismissal in local and session storage under `aip2026.community-notice`. Closing it after acknowledgment keeps the original acknowledgment. When storage is blocked, the preference lasts for the current page.

The notice focuses its heading, traps Tab/Shift+Tab within its close and acknowledgment buttons, makes the directory and skip link inert, and restores focus on exit. Dismissal preserves the directory filters, search, sorting, collection and URL. The notice, provider details, and filter drawer are mutually exclusive; the existing MuseAI guide still nests within provider details. Static markup remains hidden without JavaScript. The exact three approved paragraphs retain the directory's independent-service disclaimer, referral-evaluation advice and transparency commitment; provider/referral records are unchanged.

## Checks

```powershell
npm install
npm test
```

Tests execute the real provider, adapter, and view scripts against a small DOM double. They cover record coverage, exact card/modal links, filters/search, collections/sorts, modal state, nested guide, optional metadata, unsafe URL rejection, and theme state. Notice coverage adds fresh display, persisted reloads, invalid/versioned records, storage exceptions, focus restoration/trapping, manual reopening, shortcut guards, state-preserving exits, overlay exclusivity, and missing-markup recovery. CSS parsing uses the existing PostCSS dependency.

The approved preview passed real-browser ordering, complete-search, expansion, quick-filter, keyboard, disclosure, modal-focus and setup checks, with no overflow at 320, 390, 768 and 1440 pixels. Axe WCAG A/AA checks reported zero violations in tested light/dark desktop and mobile states; this does not replace a human screen-reader review. All 84 served static files matched the staged application. Directory CSS is hand-authored and requires no build; `build:css` remains for the legacy Tailwind stylesheet.

## Hosting and anonymous click events

Vercel Web Analytics collects page views on the Vercel production hostname via the host-gated HTML loader in `js/vercel-analytics.js`; it does not run on Cloudflare or local hosts. The separate click-event receiver is served by Vercel at `api/events.js` and by Cloudflare Workers through `cloudflare/worker.mjs`. Both receivers accept only allowlisted event properties, validate same-origin requests, and write basic events to platform logs. The click-event client adds no cookies, identifiers, raw searches, URLs or referral codes, and honors DNT/GPC. Vercel's dashboard provides page-view reports; there is no custom analytics database. Platform access logs are separate from application event payloads.

GitHub Pages can serve the static directory but cannot run the Vercel event receiver. Local static browsing also works without analytics. Deployment protection remains a Vercel project setting.

### Cloudflare Workers

Production: https://api-hub-2026.tsmhabib03.workers.dev/

Run `npm run build:static` to copy only the public website into `dist/`, and `npm run test:cloudflare` to verify public-file isolation and the Worker receiver. `npm run deploy:cloudflare` rebuilds and deploys to the `api-hub-2026` Worker. Its account subdomain is `tsmhabib03`; other account Workers retain their names. The previous `new-free-api-providers-2026` address redirects to the new hostname through `cloudflare/redirect.jsonc`.

In Cloudflare's Git-connected build settings, leave the optional build command blank because Wrangler runs `build:static` itself. Set deploy command to `npm run deploy:cloudflare`, root to the repository root and Worker name to `api-hub-2026`. Commit/push the configuration and public website first; CLI deployment alone does not update GitHub. Keep production publicly accessible and optionally protect previews. Vercel remains available during migration.

Public assets include neither `.env*` nor local screenshots/tests/research files. The generated provider-category map stays outside `dist/` and is bundled into the Worker. Asset caching lives in `cloudflare/_headers`. The build creates content-hashed `/static/` URLs for CSS, JavaScript, images and fonts and rewrites their references. Those URLs cache for one year with `immutable`; HTML and compatibility CSS/JS paths revalidate. New content gets a new URL. The Worker maps `/` to `index.html`, preserves `/setup.html`, and routes only `/api/events` through the anonymous event receiver. Search filters are evaluated once per render, SVG icon templates are reused, and returning to a tab no longer rebuilds the directory unless time-dependent data expired.

## December 16 provider and loading update

Jarvis AI is pinned in maintenance with its next model update TBA for January 2027. ChatflowsAI replaces RoutixAI in the pinned lineup and carries the blue glass-card treatment, an OpenAI-compatible label and the owner-reported GPT 6.3 Astra marked currently working. Inference and model status have not been independently verified. RoutixAI stays searchable in More API gateways, and the provider links remain unchanged.

XingChiAPI displays 300 daily bonus API credits alongside its existing $1,000 subscriber offer. OmniAI displays the owner-supplied “Get $1,000 in Astra & Sol credits, plus $288 in daily rewards!” in a violet two-column offer treatment on cards and in details. No account, reward-redemption or inference verification is implied.

The directory self-hosts licensed DM Sans and JetBrains Mono fonts, loads the Exo Switch screenshots on demand, uses compact WebP logos, and defers offscreen category rendering. Search reuses normalized provider text and batches typing updates. CSS/JS references use content hashes with bounded caching. Local static browsing remains supported.

## Six pinned providers

Curated pins are PixRouter -> Jarvis AI -> ChatflowsAI -> XingChiAPI -> OmniAI -> AgentRouter. Jarvis follows PixRouter with an in-maintenance badge and January 2027 update marked TBA. ChatflowsAI carries the blue glass-tile card styling formerly used by RoutixAI and an owner-reported GPT 6.3 Astra currently-working label. Inference has not been independently tested. RoutixAI remains listed under More API gateways. At narrower widths the same pin order stacks. OmniAI keeps its referral URL and dated listing evidence, and remains in Recently Added. Its pinned card uses a violet full-width strip with $1,000 Astra & Sol credits and a separated $288 daily rewards line; the details dialog retains its two-column offer.

## December 23 EazyData addition

EazyData API appears in Recently Added with the supplied logo and only https://eazydata.org/sign-up?aff=1reR as its outbound destination. The overview describes a unified AI gateway, compatible routes, team management and pay-as-you-go monitoring. Claims are owner-supplied; pricing amounts, free credits, exact model versions, performance and inference remain unverified.

## December 26 provider update

Keke AI and Slexer join Recently Added alongside returning ChatflowsAI and ThreeRouter. Keke AI uses the GoRouter logo. Slexer uses the supplied logo and only https://slexer.in/r/SLX7316. Signed-out visitors to https://ai.chatflowsai.com/affiliate reach the ChatflowsAI login screen. Public pages were checked without creating accounts or testing inference.

## December 27 provider update

[Salgrouter](https://api.ai.salgr.top/router/?ref=cs7eEE4t) joins Recently Added and Conditional free. SmartRouter selects models within four points of a target intelligence score. The responding model determines the price. The public page was checked without testing inference.

ChatflowsAI replaces RoutixAI in the pinned lineup with the reused blue glass-card design and an owner-reported GPT 6.3 Astra currently-working label. Jarvis AI is marked in maintenance with its next model update TBA for January 2027. Inference and model status have not been independently verified.
