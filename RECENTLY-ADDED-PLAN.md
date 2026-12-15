# Recently Added audit and refinement

## Mobile layout and motion refinement

The latest request addresses the long stacked phone layout. Keep the original ten picks, two date groups, one Get Started action and 12px/8px card geometry. At phone widths, use independent horizontal native swipe rows below a compact featured card. Show part of the next tile to expose scrollability, keep date/name content readable, retain vertical page scrolling and preserve horizontal positions during rerenders. Desktop keeps the existing side-by-side composition.

Motion thesis: provider navigation has a directional 220ms transition connecting the selected tile to its preview, with cancellation on rapid navigation. Keyboard movement is immediate. Direct buttons have 160ms press feedback and action arrows have subtle hover movement. Reduced-motion users receive instant provider changes and color feedback. No autoplay or additional dependency. An offscreen preview returns into view on phone selection; a visible preview stays in place.

Verification: Chromium touch emulation at 320x740, 390x844, 430x932 and 844x390 passed native swipe, canceled-touch recovery, tile taps, independent group scrolling, rerendered scroll/focus preservation, keyboard movement, rapid transition cancellation and reduced motion. The original ten-pick/5+5 grouping, one Get Started action, 81 populated directory records and 12px/8px radii remain covered. Physical-device testing remains unperformed.

## Current approved refinement — December 15

This revision supersedes the expanded archive and bookmark implementation described below. Restore the original ten curated picks, keeping five current-week and five earlier picks at the release date. Other directory records remain accessible through categories/search. Preserve the Recently Added heading, featured preview, keyboard navigation, date grouping and directory loading recovery.

Replace the bookmark rows with compact rectangular provider tiles showing logo, name and date. Give every tile a visible resting border, 8px corners and a background/border hover change using the existing palette. Use 12px corners for all provider cards and 8px for their logo containers. Remove bookmarks, Saved state and the retired bookmark icon. The featured card action area contains only Get Started; its existing title/body dialog behavior remains.

All 34 retained directory/analytics tests passed. Chromium checks passed at 320, 390, 768, 1024, 1380 and 1920px in both themes, verifying 10 picks, 5/5 groups, no bookmarks, one exact Get Started link, 12px provider-card and 8px tile radii, visible resting borders, hover feedback, keyboard wraparound, filtering and fresh loading with 81 records. Blocked browser storage also leaves discovery functional. Current screenshots are `.shots/tiles-*.png`; physical-device validation remains unperformed. The review and plan below document the prior iteration, not the current scope.

## Audited implementation

Fresh live visits at 390px and 1380px populate all 81 directory records without filters or script errors. The directory reads `js/providers.js` synchronously through ordered scripts; it has no framework hydration or remote provider fetch. The first-visit community dialog appears after the cards populate. The false empty state was not reproduced under normal loading.

The adapter finds 44 eligible recent records but truncates the list to ten. This silently removes 34 older entries from this browser, even though category search still reaches them. The view also holds selected ID, saved IDs, Saved mode and a separate mutable visible array; partial rerenders can lose focus and scroll positions. Mobile row selection currently opens a dialog automatically.

## Implementation plan

1. Preserve the shared featured card and This week/Earlier groups. Use the permanent heading Recently Added and total matching arrival count. Keep the approved priority order, then include every eligible dated record with no expiry or truncation; preserve existing evidence rules and exact URLs.
2. Give each list its own bounded, keyboard-accessible scroll region with visible themed scrollbars, stable group headings, empty-group copy and complete counts. Keep the preview beside the groups on wide desktop and stack the preview/groups on phones. No pagination controls or dependencies are needed at this size.
3. Keep selected ID, saved IDs, Saved mode and status in one arrival-state object. Derive matching visible items from data/filter state; rerender only when list membership changes, preserve group scroll positions, and update selection/bookmarks in place. Selection updates the featured card; Details remains the explicit dialog action. Next/previous and keyboard movement reveal the selected row within its scroll region.
4. Reuse existing colors, fonts, shared buttons and card markup. Refine alignment, spacing and focus inside scroll boundaries; remove the decorative heading icon and disable the featured card gradient. Use dates from original addedAt, provide full dates to assistive tools, and retain useful provider tags.
5. Separate loading/data failure from genuine zero search results. Show an accessible loading message before initialization; expose a retry action when scripts/data fail. Protect initialization from missing data and optional icon errors, synchronize browser-restored search values, and keep first-visit behavior intact.
6. Verify real fresh visits, slow/failed scripts, blocked storage, 0/1/many results, Saved/filter combinations, last-item removal, week rollover, exact links, focus and independent scrolling. Test Chromium desktop/mobile in both themes with additional touch, zoom and forced-color checks. Use production data and test-only scaling fixtures.

## Boundaries

Retain API Hub branding, pins, category sections, existing provider facts, community notice and provider dialogs. Preserve `#new-providers` as a stable incoming link. No site-wide redesign, new gradients, fabricated providers, or new dependencies. The current task authorizes implementation and verification; production publication is a separate scope decision.

## Resolved findings

| Severity | Finding | Resolution |
| --- | --- | --- |
| P1 | 34 eligible records silently excluded by the ten-item adapter cap | Removed truncation; all 44 eligible records appear once in the recent lists. Existing ranking/evidence remain intact. |
| P2 | Section heading suggests only current-week entries | Permanent Recently Added heading and total arrival count; complete group counts remain visible. |
| P2 | Unbounded lists grow the page and displace older entries | Independent, labeled scroll regions with visible themed scrollbars, keyboard access and bounded height. Both groups remain present, including empty states. |
| P2 | Partial/full renders can lose focus and list position | One owner for saved/selected state; derive entries on demand; preserve scroll positions and restore surviving focus. Selection updates the featured card without automatic mobile dialogs. |
| P2 | Missing/failed scripts have no useful recovery path | Loading/data-error/search-empty states are separate; critical script failures show retry. Normal fresh visits did not reproduce false empty results. |

## Verification and technical audit

| Dimension | Score / 4 | Evidence and limits |
| --- | --- | --- |
| Accessibility | 3 | Visible keyboard focus, group labels, selection/bookmark state, keyboard reveal and dialog return focus passed. Tested text contrast minimum 4.91:1 light and 5.84:1 dark. No full screen-reader certification. |
| Performance | 3 | No new dependencies or network provider fetch. Selection updates one featured card and row state; lists use native scrolling. A test page with 244 eligible rows passed full access/navigation. No broad performance benchmark. |
| Theming | 3 | Existing palette reused; both themes and forced colors passed. Incumbent design metadata contains drift outside this scope. |
| Responsive design | 3 | Chromium at 320/390/768/1024/1380/1920px, 200% zoom, touch taps and synthesized touch scrolling passed. Physical devices remain untested. |
| Implementation integrity | 4 | Existing provider data, URLs, evidence rules, shared cards, branding and boundaries preserved. No truncated archive, duplicated arrival-state owner or new decorative gradient. |
| Total | 16 / 20 | Good within the tested surface; remaining limits are broader accessibility/device/performance validation. |

All 38 automated directory/analytics checks passed. Browser checks cover fresh profiles, delayed/failed provider/adapters/views scripts, retry, optional icons, blocked storage, persistent bookmarks, Saved/search interaction, 0/1/many matches, complete list counts, keyboard wraparound, selected-row visibility, last-save removal, scrolling and focus restoration. Existing exact card/modal links and category behavior passed. Production's current fresh visit was audited before editing; the refined build was verified locally and has not been published in this task.

The Impeccable detector ran once. Five warnings concern incumbent search padding, small typography, notice leading and shell shadow; advisory palette/type/radius findings reflect stale design documentation. No new mechanical warning was introduced in this refinement. Detector output is `.shots/recent-detector.json`; current desktop/mobile screenshots are `.shots/recent-*.png`. The intentional existing 12–15px metadata sizes and 19–23px section/title hierarchy reuse the incumbent styles. No unrelated drift repair was performed.
