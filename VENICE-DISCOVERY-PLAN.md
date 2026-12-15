# Venice and weekly discovery

## Aim

Give Venice a prominent first appearance and keep every previous pick within one selection. Preserve the four pinned providers, the placement of Install needed, search, filters and existing referral links.

## Layout and interaction

1. Link to the weekly section from the introduction. Count only additions since Monday in Manila.
2. Show one full preview alongside a directory of names, logos and dates. Keep this week and earlier picks side by side. Move the preview above both groups when the available width falls below 790 pixels.
3. Let visitors select a name directly or move through the list with previous, next, arrow keys, Home and End. Keep the preview still until a visitor makes a selection.
4. Display larger, outlined tags. Reserve the NEW tag for the current week. Switch the heading to Recent additions when the week has no matches.
5. Put the short Venice summary on the card. Include privacy modes, creative tools, free app limits and paid API pricing in Details. Preserve the submitted logo and referral URL.

## Acceptance checks

Check the ten selections, wraparound, keyboard operation, filtered single result, missing section, weekly rollover and link destinations. Review desktop and phone layouts in both themes and keep all existing directory and analytics tests passing.

## Follow-up plan for managing weekly picks

Keep both date groups visible by default. Give each provider a clear row, a selection check and a separate bookmark control. Show the saved count and let visitors narrow the preview and navigation to those picks. Store only provider IDs locally and keep the controls usable without storage.

On narrow screens, give each row the full available width. Open the existing details dialog from a row and return focus to that row on close. Check keyboard movement, bookmark persistence, removal of the last saved item and the interaction with directory filters before deploying.

## Follow-up implementation and validation — December 15

Implemented divided rows, visible selection checks, independent bookmarks and a Saved toggle with a matching count. Both groups remain visible by default; Saved limits only the weekly browser and its navigation. Local storage contains provider IDs only. Malformed or blocked storage cannot block browsing, and removing the last saved match returns to all matching weekly listings with a status message.

The preview stacks below 790px of section width. Below 465px, groups become a single column with full-width rows and 44px bookmark controls. Activating a stacked row opens the existing provider dialog; Escape restores focus to that row. Arrow keys, Home and End select providers without opening the dialog.

All 34 directory and analytics tests passed. Chromium checks passed at 320, 390, 768, 1024, 1380 and 1920px in both themes with ten rows, no horizontal overflow or script errors, persistent bookmarks, Saved/search combinations, keyboard movement, modal focus restoration and blocked-storage recovery. Fresh screenshots are in `.shots/weekly-*.png`. The Impeccable detector ran once; advisory findings reflect existing design documentation drift and incumbent styles. New rows reuse the existing colors, control sizes, and focus system. Physical-device and screen-reader review remain unperformed.
