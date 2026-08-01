# Concept-to-render fidelity ledger

Reviewed on 2026-08-01 against the native 1505 x 1045 concept and the running app at desktop and mobile viewports.

| # | Concept anchor | Render evidence | Result |
|---|---|---|---|
| 1 | ReThread wordmark, compact navigation, large editorial headline, and short explanatory copy | Header hierarchy and above-the-fold copy match the concept | Pass |
| 2 | Open three-region workspace with catalog, central model preview, and fit facts | Desktop grid preserves the same regions and reading order; mobile intentionally stacks them | Pass |
| 3 | Three-garment catalog with the indigo chore jacket selected | All three project-owned garments appear; selection updates product, facts, and preview | Pass |
| 4 | Full-body central model, Original / Virtual try-on control, and save action | Full body and shoes remain visible with `object-fit: contain`; both modes and save flow were exercised | Pass |
| 5 | Rule-separated fit facts, vermilion primary action, and two-column evidence band | Measurements, condition, material, returns, CTA, and evidence boundary match the concept | Pass |

## Corrections made during review

- The first desktop render cropped the synthetic model. The preview image was changed from `cover` to `contain` at desktop sizes.
- Text glyphs in the evidence band were replaced with project-owned SVG icons for predictable rendering.
- Mobile keeps the catalog as an intentionally horizontal internal rail. At 390 CSS pixels the page width is 375 pixels, with no document-level horizontal overflow.

## Intentional difference

The implementation adds one quiet status line beneath the preview. It explicitly distinguishes a fixture result from a live YouCam result. This is required for truthful evidence and does not change the concept's structure or visual hierarchy.

## Interaction evidence

- All three garments update the preview and their five fit facts.
- Original / Virtual try-on switches in both directions.
- Fixture generation reaches its labelled result state.
- Save look and saved-looks modal work.
- Browser console: zero warnings and zero errors after desktop and mobile flows.

Evidence images:

- `docs/assets/rethread-concept.png`
- `docs/assets/rethread-render-desktop.png`
- `docs/assets/rethread-render-mobile.png`
