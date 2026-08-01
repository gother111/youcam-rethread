# ReThread

**Give one-of-one clothes a second chance.** ReThread is an evidence-aware virtual try-on experience for secondhand retail. It uses Perfect Corp.'s YouCam Clothes Virtual Try-On API for the visual appearance question while keeping seller measurements, garment condition, material, and returns as a separate fit-facts layer.

![ReThread design concept](docs/assets/rethread-concept.png)

## Truthful status

The credential-free fixture experience is built with wholly synthetic people and original unbranded garment assets. The real server-side YouCam `cloth-v3` adapter is implemented and unit-tested against the official request/response contract, but **no YouCam API call has been made yet**. A real call requires the entrant's YouCam account, hackathon redeem code, API key, and a public HTTPS deployment.

The interface labels fixture mode and never presents the included generated results as YouCam evidence.

Public source: https://github.com/gother111/youcam-rethread

## Why secondhand is different

Conventional fashion retail can photograph one style once and sell thousands of copies. A resale shop often has only one item in one condition, so every uncertain purchase risks returning a one-off garment to a small seller. ReThread combines two different kinds of evidence:

- YouCam virtual try-on for color, silhouette, texture, and styling;
- seller-measured facts for ease, length, mobility, condition, and returns.

The app deliberately says the preview does not prove exact physical fit.

## Run locally

Requirements: Node.js 20+ and npm.

```bash
npm ci
npm run dev
```

Open `http://127.0.0.1:5173`. Fixture mode makes no external API call and uploads no personal image.

## Verify

```bash
npm run check
```

This runs the catalog and YouCam adapter tests, TypeScript checks, and the production Vite build.

## Live YouCam path

The live adapter follows Perfect Corp.'s current official contract:

1. `POST https://yce-api-01.makeupar.com/s2s/v2.0/task/cloth-v3`
2. server-side `Authorization: Bearer ...`
3. project-owned public source and reference image URLs
4. `garment_category: upper_body`
5. poll `GET /s2s/v2.0/task/cloth-v3/{task_id}` until a result URL is returned

Set only on a reviewed public deployment:

```dotenv
VITE_YOUCAM_LIVE=true
YOUCAM_API_KEY=...
PUBLIC_APP_ORIGIN=https://your-public-host.example
```

`YOUCAM_API_KEY` is server-only. Never prefix it with `VITE_` or commit it. The API route accepts only the three catalog IDs, constructs its own image URLs, rejects non-HTTPS origins, and never accepts arbitrary remote image URLs from a browser.

## Project map

- `src/`: app UI, catalog, fixture/live state handling
- `api/try-on.ts`: server-only task creation and polling route
- `server/youcam.ts`: official `cloth-v3` adapter and response validation
- `public/assets/`: project-owned synthetic demo imagery
- `docs/DEMO_SCRIPT.md`: timed final-video script and live-evidence checklist
- `docs/`: rules evidence, design system, submission draft, and gates
- `tests/`: catalog and integration-contract tests

## Official references

- [Hackathon overview](https://youcam-api.devpost.com/)
- [Official rules](https://youcam-api.devpost.com/rules)
- [Official AI Clothes Virtual Try-On docs](https://docs.perfectcorp.com/reference/ai_clothes)
- [YouCam API access](https://yce.perfectcorp.com/ai-api)
- [Public source repository](https://github.com/gother111/youcam-rethread)

## License

[MIT](LICENSE). The generated assets are original project fixtures. They contain synthetic people and unbranded garments and may not be represented as Perfect Corp. outputs.
