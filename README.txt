BA SALES - SIMPLE VERSION v3.1 (no scanner)

1. Upload ALL files in this folder to your GitHub repository (index.html at the top level). Replace the old files.
2. Settings > Pages > Deploy from a branch > main > / (root).
3. Saved reports and locked names are kept (the storage name is unchanged).

New in v3.1:
- Product lines collapse to one line once done; tap a line to edit it.
- Size and color are chips (tap) instead of dropdowns. Quantity has - and + buttons.
- "Total units" and "Save daily report" stay at the bottom of the Report screen.
- Dark mode button (moon/sun) and English/Tagalog button (EN/TL) in the top bar. Both are remembered on the phone.

Version tracking: the app version (3.1) is shown at the bottom of the app and written into every export.
Excel "Daily Summary" has "Saved In Version" and "Exported In Version"; other sheets and the CSV have "App Version".
When you change the app next time, edit APP_VER near "function xml(" in index.html (e.g. '3.2') and also bump V in sw.js.

Step markers: on a product line, steps are numbered (1 Brand, 2 Bra or panty, 3 Size, 4 Color) and a pink "Tap here" marker shows the next step.
For brands that sell both bras and panties, the BA picks Bra or Panty first, and only that type's sizes are shown.
