---
name: API Hub directory
description: A lavender discovery workspace with warm card focus and violet provider details.
colors:
  canvas: "#a49aeb"
  surface: "#ffffff"
  surface-soft: "#f8f9fc"
  ink: "#222331"
  muted: "#626274"
  line: "#eeeef4"
  primary: "#4469dc"
  primary-hover: "#3154c4"
  violet: "#7950dc"
  violet-soft: "#f0eafb"
  violet-ink: "#7352a6"
  mint-soft: "#e6f5ee"
  mint-ink: "#307255"
  blue-soft: "#eaf1fd"
  blue-ink: "#3e6a9f"
  red-soft: "#fff0ee"
  red-ink: "#b3443e"
  modal-action: "#8350e3"
  dark-canvas: "#302951"
  dark-surface: "#191923"
  dark-ink: "#f0eff7"
  dark-muted: "#b0adbf"
  dark-primary: "#8ba4ff"
  launch-scrim: "rgba(18,18,20,.88)"
  launch-glass: "rgba(255,255,255,.065)"
  launch-border: "rgba(255,255,255,.3)"
  launch-ink: "#ffffff"
  launch-body: "#dedee1"
  launch-muted: "#bcbcc3"
  launch-discord: "#5865F2"
  launch-discord-hover: "#4752c4"
  launch-amber: "#F59E0B"
  launch-emerald: "#10B981"
  launch-wlmc: "#141416"
typography:
  display:
    fontFamily: "DM Sans, system-ui, sans-serif"
    fontSize: "34px"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.035em"
  title:
    fontFamily: "DM Sans, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 700
    lineHeight: 1.35
    letterSpacing: "-0.02em"
  body:
    fontFamily: "DM Sans, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.6
  card-body:
    fontFamily: "DM Sans, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.7
  label:
    fontFamily: "DM Sans, system-ui, sans-serif"
    fontSize: "11px"
    fontWeight: 500
    lineHeight: 1.5
  code:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "11px"
    fontWeight: 400
    lineHeight: 1.6
  launch-title:
    fontFamily: "DM Sans, system-ui, sans-serif"
    fontSize: "32px"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "-0.035em"
rounded:
  tag: "5px"
  control: "8px"
  input: "10px"
  card: "16px"
  shell: "24px"
  modal: "26px"
  action: "30px"
spacing:
  small: "8px"
  medium: "16px"
  large: "24px"
  shell-inline: "42px"
  modal-inline: "44px"
  launch-gap: "18px"
  launch-inline: "26px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface}"
    rounded: "{rounded.control}"
    padding: "8px 11px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
  button-secondary:
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "8px 11px"
    height: "44px"
  search:
    backgroundColor: "{colors.surface-soft}"
    textColor: "{colors.ink}"
    rounded: "{rounded.input}"
    height: "46px"
  provider-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "24px 22px 20px"
  modal-action:
    backgroundColor: "{colors.modal-action}"
    textColor: "{colors.surface}"
    rounded: "{rounded.action}"
    padding: "13px 24px"
    height: "54px"
  launch-card:
    backgroundColor: "{colors.launch-glass}"
    textColor: "{colors.launch-ink}"
    rounded: "{rounded.card}"
    padding: "26px"
  launch-discord:
    backgroundColor: "{colors.launch-discord}"
    textColor: "{colors.launch-ink}"
    rounded: "{rounded.control}"
    padding: "11px 14px"
    height: "46px"
  launch-discord-hover:
    backgroundColor: "{colors.launch-discord-hover}"
---

## Overview

**Creative North Star: "Useful discovery, warm focus."**

The directory is a quiet white workspace held by a lavender canvas. Provider content owns the hierarchy. Warm radial light marks the card a visitor is exploring; a violet fade and floating logo give the selected provider a focused details view.

This documents the implemented directory in index.html. The existing setup documentation has its own styling. Values are derived from code; historical verification notes below retain their original scope and do not establish current rendered verification.

The community launch announcement is a scoped neutral-glass exception within that directory. Two equal community cards share one floating close control, with readable policies revealed by a desktop flip or mobile disclosure. Its graphite material, white border light and Discord actions are local to the announcement; they do not replace the directory's lavender identity.

**Key Characteristics:**

- Lavender framing with white content surfaces.
- Compact metadata and readable provider descriptions.
- Warm card hover and focus with a violet details modal.
- Honest unknown, offline and missing-link states.
- Neutral twin-glass community announcements with independent details.

## Colors

Blue #4469dc carries directory actions, active collections and input focus. Violet and mint distinguish metadata. Ink #222331 and muted #626274 sit on white and pale neutral fields. Offline notices use red #b3443e on #fff0ee.

Dark theme changes the canvas to #302951, surfaces to #191923, ink to #f0eff7 and muted copy to #b0adbf. Actions become #8ba4ff with dark text. The modal retains a purple field while its lower content fades into the dark surface.

**The Truth Rule.** Color may distinguish a recorded state; it must not imply measured reliability or an undocumented capability.

The launch announcement uses the scoped launch palette: a graphite scrim desaturates the underlying page, translucent white glass defines the cards, and white foregrounds retain contrast. Discord blue identifies the outbound actions. Amber and emerald dots accompany explicit pre-launch labels; emerald does not assert verified availability. The monochrome wlmc badge remains dark. Purple, violet and brown/red fills are excluded from this component only.

## Typography

DM Sans is the display and body face, with system-ui as the loading fallback. JetBrains Mono is reserved for model IDs and invitation codes. The directory self-hosts licensed Latin subsets with font-display swap; setup documentation retains its existing font loading.

The directory heading is 34px/1.25 at weight 600, card titles 18px/1.35 at weight 700, descriptions 13px/1.7, body text 14px/1.6, and metadata generally 11–12px. Modal headings are 32px/1.25; modal body copy is 14px/1.75. Small screens reduce the page heading and retain card titles at 18px. Descriptions clamp to two lines; full copy is available in details.

**The Code Rule.** Monospace identifies literal model IDs or copyable codes.

Launch titles use the launch-title role, reducing to 30px below 768px. Details titles use 23px/1.25 desktop and 21px/1.12 mobile. Launch prose is 14px/1.6, lineup text 13px/1.8, and secondary reading notes 12px/1.6. These compact title proportions are component-specific rather than a replacement body scale.

## Layout

The application shell is at most 1320px wide. Desktop body padding is 48px 36px. A 200px sidebar sits beside the main grid with a 38px gap and 42px shell padding. The card grid has three fluid columns with 17px gaps.

At 1190px and below the grid becomes two columns and the sidebar narrows to 165px. At 730px the sidebar becomes a fixed filter drawer, search moves below navigation, and result announcements remain visually hidden but accessible. At 490px the grid becomes one column. At 360px shell padding contracts further.

The provider modal is at most 600px wide, with a viewport-bounded scroll container and a hidden scrollbar. Wheel, touch and keyboard scrolling remain available. Its 170px hero ends behind an 88px logo that overlaps by 44px. Content starts with 68px top padding. Small and short viewports reduce hero/logo dimensions while preserving scroll access.

The community launch panel has a maximum width of 860px. Its pair uses two equal flexible columns and an 18px gap at 768px and above; below 768px it stacks in one column with a 16px gap. Card insets are 26px on desktop and 24px on mobile. A sticky close row sits above the pair. The entire panel scrolls within safe-area-aware viewport bounds, keeping one shared close reachable without nested card scrolling. JavaScript equalizes the desktop content region to the tallest currently visible face; mobile content returns to natural height.

## Elevation & Depth

The shell casts 0 20px 70px rgba(67,53,133,.13). Cards use 0 5px 20px rgba(46,43,82,.085), becoming 0 12px 32px rgba(46,43,82,.13) during hover or focus. A translucent warm radial layer fades in within the card; it carries no information independently of focus.

The modal uses 0 24px 90px rgba(27,15,56,.25), with 0 12px 28px rgba(82,39,150,.17) beneath the floating logo. Its dimmed backdrop uses a 5px blur to preserve focused context.

The launch cards use a 22px backdrop blur over neutral translucent glass, a fine white edge and an inset white reflection. Their neutral depth shadow is `0 16px 42px rgba(0,0,0,.16)`. Fine-pointer hover raises the explored card by 4px, lights a cursor-tracking masked border and dims its sibling to 0.85 unless that sibling contains keyboard focus. The independent rotating inner layer keeps hover lift separate from the details flip.

## Shapes

Cards use 16px corners, the desktop shell 24px, and the modal 26px. Compact tags use 5px; ordinary actions use 8px; search uses 10px. Modal actions are 54px high rounded pills. Provider logos sit in colored rounded squares. The reference-driven modal includes a subtle geometric grid at the edges of its purple field.

Launch cards retain 16px corners and use 8px Discord actions. The shared 44px close is circular and sits outside the card silhouettes. The wlmc badge is a 52px square with 12px corners; LarperRouter retains its supplied artwork at the same footprint.

## Components

Provider cards stack logo/date, name, description, tags, feature bullets, availability, three metrics, and actions. A Featured badge uses the shared card structure. Hover and focus-within activate the warm gradient. Details opens the modal; Docs and Get API remain independent links.

Primary directory buttons are blue with white text in light theme and dark text in dark theme. Secondary buttons use an outlined neutral surface. Icon controls are 44px square. Global focus uses a 3px accent outline with a 4px offset.

Checkbox filters group category, auth, status and client compatibility. Options use OR within a group and AND across groups. Collections scroll horizontally when space is limited. Active collections use blue text and a 2px underline.

The shared modal injects the selected provider record. Documentation and Get API are stacked pills; Get API includes a white circular arrow. Technical models, metrics and connection details sit in a disclosure. Escape, backdrop and close controls restore focus; the background is inert. The nested MuseAI guide preserves the parent's selected provider.

**The Unknown Rule.** Unpublished metrics render "Not listed"; other missing technical details render "Not documented". Offline providers stay visible and cannot launch sign-up.

Motion is bounded: a 280ms modal arrival, 300ms warm overlay fade, and 220ms filter drawer transition. Reduced-motion preferences remove these transitions and entrance animation.

### Twin-glass community announcement

Each card has a front, details face and persistent Discord footer. The outbound link remains an ordinary anchor independent of the details interaction. At desktop widths the inner content rotates around the Y axis over 380ms with `cubic-bezier(.22,1,.36,1)`; below 768px details expand inline. The two details states remain independent through viewport changes. The active face is exposed to assistive technology and keyboard focus while its inactive counterpart is inert. Mobile keeps the front available while its details are open. Visible details/back buttons provide the keyboard equivalent of card-body activation.

Arrival uses 300ms `cubic-bezier(.16,1,.3,1)`; hover transitions use 200ms ease. Reduced motion removes entrance, flip, disclosure and lift movement. Focus uses a white 3px outline with a 4px offset. Forced colors replace decoration with system surfaces; missing backdrop-filter support uses opaque neutral fallbacks. Selection uses a pale neutral highlight with dark ink.

**The Independent Action Rule.** A community's Discord link opens its own exact destination without changing either card's details state.

## Do's and Don'ts

### Do

- Do preserve exact provider endpoints and referral parameters.
- Do pair color with explicit availability text.
- Do keep full provider descriptions available in the modal.
- Do preserve keyboard focus, mobile announcements and reduced motion.
- Do use the same white card structure for featured and ordinary providers.

### Don't

- Don't invent request rates, latency, uptime, models or auth methods.
- Don't replace provider-specific links with placeholder endpoints.
- Don't hide offline records or remove their stored URLs.
- Don't treat old screenshots or code tests as current rendered verification.

## Community notice

## December 16 offer refinement

The final pinned layout has six providers: PixRouter and RoutixAI, then XingChiAPI and OmniAI, then FreeGG and AgentRouter. OmniAI's pinned card uses a full-width violet offer strip with a 24px primary amount and a separated 16px daily-reward line, matching the placement and readability of XingChiAPI's mint strip. Narrow grids stack in that DOM order. OmniAI's details dialog retains its two-column offer. Both themes use existing violet tokens; no new motion is added.

FreeGG is the fifth pin, using the shared provider card. Its model tag names the owner-supplied `gpt-6.1-sol`. Token Forge moves to More gateways. XingChiAPI's existing mint subscription strip adds a separated daily-credit line. OmniAI's distinct violet offer uses two columns: $1,000 Astra & Sol credits and $288 daily rewards, separated by a 1px rule. The same treatment appears in details. Its amounts use 28px/1.2 at weight 700, reducing to 24px on very narrow screens; captions use 12px/1.5 at weight 600. Both themes use existing violet tokens. This intentionally preserves the requested offer emphasis without adding a decorative icon or an earnings claim beyond supplied copy.

Directory scripts defer without losing their dependency order. Offscreen category sections use content visibility; activating category navigation reveals those sections before native anchor scrolling to preserve accurate destinations. Hidden promotional screenshots receive sources when the dialog opens. The directory self-hosts licensed DM Sans and JetBrains Mono Latin subsets. These changes do not replace the incumbent visual world.

The offer release passed the existing 38 automated tests and rendered checks at 1380, 768, 390 and 320px in both themes. Detector observations include intentional source-less hidden promotional images populated on open, alongside incumbent tight typography, search-wrapper spacing and design-document drift. Browser checks verify the hidden images download successfully when opened.

The latest approved notice reference uses its own scoped card geometry while the directory and provider dialogs keep their existing styles. The card is at most 410px wide with 16px corners, 26px body insets and an off-white #f7f7f5 reading surface. Primary copy uses #191a19 at 23px/1.18, weight 600; secondary copy uses #62645f at 19px/1.25; tertiary copy uses 13px/1.4. This deliberately dense hierarchy follows the supplied vertical reference. At narrow widths the type scales to 22px and 18px, body insets become 22px, and safe-area padding surrounds the viewport-bounded scrolling card.

The 230px header is a rectangular orange/coral, lavender and beige mosaic, made from 24 overlapping translucent blocks over #ff7753, #d9cdb4, #bda6ec and #d7b9cb. A second palette crossfades through opacity over 14 seconds in each direction. Pixel boundaries remain still and sharp. The inset translucent title bar holds a 38px circular container for the existing site favicon and a 44px close control. Short viewports reduce the header to 170px or 130px. Reduced motion stops the fade, and forced colors replace the decorative mosaic with the system canvas.

One 48px acknowledgment button uses #20221f with light text and 9px corners. In dark theme the reading surface becomes #24242a, primary text #f5f4f0, secondary text #bbbcb7, and the button #eeeae1 with dark text. The 45% black backdrop and neutral 0 24px 80px shadow focus the notice. Existing focus, inertness, persistence, dismissal and reopening behavior remains part of the component contract.

This rebuild passed the DOM-double regression tests and CSS parsing. Impeccable's detector flagged the intentional reference-driven tight leading and new scoped palette/type values, alongside incumbent directory findings. Native rendering, screen-reader behavior and visual fidelity could not be reviewed because browser access was unavailable; these remain explicit verification limits.
