# Devpost submission draft

Do not replace local fixture evidence with live claims until the live checklist is complete.

## Project

**Name:** ReThread

**Tagline:** Give one-of-one clothes a second chance.

## Inspiration

Secondhand shopping has a confidence problem that ordinary fashion retail does not. Every item is one-of-one, every condition is different, and a return is especially costly for a small resale shop. A beautiful virtual preview can help, but it should not pretend to answer questions that only measurements and garment facts can settle.

## What it does

ReThread lets a shopper choose a pre-owned garment, compare the original image with a virtual try-on, and save the look. Alongside the preview, it keeps seller-measured chest and length, condition, material, and return window visible. The final evidence band states exactly what the preview helps with and what measurements decide.

## How we built it

The React and TypeScript interface uses a server-only integration with Perfect Corp.'s YouCam AI Clothes Virtual Try-On API. The adapter creates an `upper_body` task with public project-owned source and garment images, then the browser polls a protected same-origin route until YouCam returns a result. The API key never reaches the browser, and garment IDs are allow-listed so a caller cannot inject arbitrary source URLs.

The credential-free fixture mode uses original synthetic imagery to exercise every app state without claiming a YouCam result or processing a real person's image.

## Why it matters

ReThread gives circular-fashion retailers a more credible way to use virtual try-on: not as an exact-fit promise, but as one evidence layer alongside the facts that prevent avoidable returns.

## Built with

Perfect Corp. YouCam AI Clothes Virtual Try-On API, React, TypeScript, Vite, Vercel Functions, Vitest, Codex Image Gen.

## Required links

- Devpost draft: https://devpost.com/software/rethread-krfzyu (project ID `1369437`; not registered or submitted)
- Live app: `[REQUIRED: public HTTPS URL with verified YouCam run]`
- Source: https://github.com/gother111/youcam-rethread
- Demo video: `[REQUIRED: public YouTube/Vimeo URL, 1–3 minutes]`

## Live form snapshot

Read-only Devpost checks at `2026-08-01T18:28:33Z` confirmed that the account can register but is
not registered, submissions are open, and a video is required. Evidence-backed draft values are:

- Submitter type: `Individual` (entrant confirmation required)
- Country: `Sweden` (entrant confirmation required)
- App status: `New`
- Project start date: `08-01-26`, supported by the first Git commit at
  `2026-08-01T16:36:32+02:00`
- Existing-project update: not applicable if `New` is adopted
- Repository: <https://github.com/gother111/youcam-rethread>

The form also requires a feature/value description and three experience answers: what was
surprising about the API, which overlooked use cases it could serve, and where the build hit a
technical wall. Keep those three as `PENDING_REAL_YOUCAM_RUN`; fixture-mode behavior cannot be
presented as API experience.

## Demo outline, target 2:20

Use the shot-by-shot script and live-evidence gate in [`DEMO_SCRIPT.md`](DEMO_SCRIPT.md).

1. 0:00–0:20: the one-of-one resale problem and evidence split
2. 0:20–0:55: select all three catalog garments and inspect fit facts
3. 0:55–1:30: run a real YouCam preview and compare Original / Virtual try-on
4. 1:30–1:55: show the visual-versus-measurement evidence band and save a look
5. 1:55–2:20: explain the server-side key boundary and retail impact
