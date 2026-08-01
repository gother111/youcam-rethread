# ReThread design specification

Accepted concept: [`rethread-concept.png`](assets/rethread-concept.png), generated with Codex Image Gen on 2026-08-01.

## Design system

- Background: warm mineral white `#f4f1eb`
- Text: ink `#11110f`; muted `#5c5a55`
- Selection/action accents: deep indigo `#101e5a`; vermilion `#e84218`
- Typography: editorial Georgia display face plus disciplined system sans-serif UI text
- Container model: open rails, rule-separated rows, one dominant image frame, one horizontal evidence band; no bento grid or nested-card dashboard
- Radius: nearly square frames; small functional radius only on controls
- Motion: short state transitions and one reduced-motion-safe loading spinner

## Component inventory

- quiet sticky header with exact concept navigation
- catalog rail with three product-image rows and one indigo selected state
- dominant synthetic-model preview with Original / Virtual try-on state control
- rule-separated fit-facts definition list and vermilion action
- honest fixture/live status plus save affordance
- two-column evidence band separating visual and measured decisions
- responsive horizontal catalog on mobile, then preview, facts, and evidence

## Intentional deviation

The implementation adds one quiet status line below the preview. It is necessary to distinguish generated local fixtures from a real YouCam result and is therefore a truthfulness control, not decorative copy.
