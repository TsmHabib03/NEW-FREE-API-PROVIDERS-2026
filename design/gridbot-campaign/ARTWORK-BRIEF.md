# GridBot PH — artwork review brief

Current implementation update: both pages now show the shared dual-card GridBot PH and EmotradeX promotion using the original uploaded GridBot logo. The 3D artwork attempts below did not return an image; no further generation request was made. See `IMPLEMENTATION.md` for current behavior and verification.

Artwork attempt 01: direction confirmed; reference preparation complete; the single authorized PixRouter request returned HTTP 429. No generated preview was returned and no retry or provider fallback was attempted. Details are recorded in `assets/gridbot/gridbot-3d-preview-01.json` without credentials.

The user's subsequent refined artwork request authorized a new single attempt (`02`) using only the original GridBot logo as the visual reference and `artwork-prompt-02.txt` as the final brief. PixRouter again returned HTTP 429; the response was classified locally as a rate-limit rejection without exposing its body. No image was returned, and no automatic retry or provider fallback was used. The original failed request remains preserved separately; the second attempt is recorded in `assets/gridbot/gridbot-3d-preview-02.json` without credentials.

## Confirmed campaign behavior

- Show the campaign banner and automatic popup on the directory homepage (`index.html`) and setup guide (`setup.html`).
- Open once per visit or reload. Dismissal applies to the current page view; search, filters, theme changes, and provider rerenders must not reopen it.
- `Explore GridBot` opens exactly `https://grid-earn.com/register?code=3A95MA` in a new tab.
- `Learn More` expands the platform highlights and full disclosure inside the same popup. Keep a concise earnings-risk/referral notice visible before expansion.
- Present GridBot as an independent promotional campaign, outside provider records, provider counts, filters, and AI-provider sections.
- Prioritize the artwork and present it for review before integrating the campaign into the site.

## Artwork purpose

Create a faithful three-dimensional rendering of the provided robot logo. The approved ticket reference supplies the polished product-render finish: bevels, glossy blue-violet reflections, soft studio light, gentle perspective, and a floating presentation. It does not supply a new mascot or gift/reward imagery.

## Identity that must remain recognizable

- Royal-blue rounded-square tile, with the existing very rounded corners and inset blue rim.
- White rounded helmet occupying approximately the original proportion of the tile.
- Two short white side ears, retaining their rounded vertical shapes.
- Wide dark-navy rounded visor, retaining its original shape and position.
- Exactly two vertical cyan capsule eyes and the existing friendly cyan curved smile.
- Subtle horizontal highlight near the top of the visor.
- Short centered white antenna stem and one glossy yellow/gold ball, with its small light highlight.
- The original head-to-tile proportions and feature spacing. Preserve the recognizable icon silhouette under a shallow perspective transform.
- No body, limbs, extra face details, additional antennae, costume, lettering, coins, gems, payout indicators, or invented brand symbols.

## First deliverable for review

One high-resolution, image-only 3D icon render. Keep the complete blue tile for this first master so identity can be compared directly with the original. Use a subtle clockwise tilt and shallow three-quarter perspective, with the face clearly readable. The finish should have convincing physical depth and clean highlights without making the white helmet transparent or obscuring the face.

Generate the master separately from modal copy, buttons, confetti, disclosure, and other UI. Those remain semantic page elements later. Reserve clean space around the icon so it can be positioned independently in either campaign surface.

Use only PixRouter, with `PIXROUTER_API_KEY` read from the local environment or ignored `.env.local`. The user explicitly prohibits another provider as a fallback. Authenticated model discovery lists `google/gemini-3-pro-image` (Nano Banana Pro) with reference-image input and editing support. Public pricing lists $0.12 per request and a 3x account-group multiplier, giving an estimated $0.36 for one request. Confirm actual consumption from token-usage delta when available. Native transparent-background support is not confirmed by PixRouter's public API specification. Generate on a uniform green chroma-key field and use the imagegen skill's bundled background-removal utility; inspect the alpha on light and dark backgrounds. Generate only one preview, save it under `assets/gridbot/`, and stop for artwork review before website integration.

## Derived asset after master approval

Prepare a mascot-only variant for the banner, retaining the same approved helmet, ears, visor, eyes, smile, and antenna treatment. Removing the blue tile changes the surrounding asset treatment, not the robot's identity. Keep this separate from the approved full-icon master.

## Review criteria

1. The render is immediately recognizable as the supplied GridBot icon.
2. Every defining feature and the original colors/proportions remain intact.
3. It reads as a real 3D object rather than a flat icon with a shadow or a different cartoon robot.
4. The face remains clear at the intended modal and banner sizes.
5. No corners, ears, or antenna are clipped; no UI, text, watermark, or unsupported earning imagery is baked into the asset.
6. Extracted edges preserve white paint, antenna gaps, cyan details, and bevels without green fringes.

## Artwork follow-up

1. Produce and review the faithful 3D master, then derive the banner mascot.
The campaign implementation is complete. Any future artwork replacement should be reviewed separately and should preserve the current popup and banner behavior.

## Campaign copy

Label: BOT SPOTLIGHT

Headline: Meet GridBot PH

Description: Explore a different kind of automated earning platform.

Discover GridBot PH, a mobile-accessible platform featuring bot-based earning packages, automated dashboard activity, advertised daily payouts, and referral opportunities.

Explore its features, available packages, and referral program.

Highlights:

- Automated bot-themed dashboard
- Multiple advertised earning packages
- Daily payout features
- Referral commission opportunities
- Mobile-friendly platform

Primary action: Explore GridBot

Secondary action: Learn More

Full disclosure (verbatim):

GridBot PH is an independently operated platform. Advertised earnings and payout claims have not been independently verified. Actual returns are not guaranteed, and participation may result in financial loss. Review the platform's terms before depositing funds. This is a referral link, and API Hub may receive a commission from qualifying registrations.
