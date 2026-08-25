# Engine notes

Vite + React 19 + GSAP ScrollTrigger + Lenis. One pinned stage. Reverse scroll undoes every camera, dash, clip, and fade because all of them are functions of a single `progress` in `[0, 1]`.

Dev URL with the Pages base: `http://localhost:5173/silver-chronicle/`.

```
npm install --no-fund --no-audit
npm run dev
npm run build
```

## Stage

- `.stage` is `700vh`. `.pin` is `position: sticky; top: 0; height: 100dvh; overflow: clip`.
- ScrollTrigger is **not** `pin: true`. It scrubs `0→1` on `.stage` (`start: top top`, `end: bottom bottom`, `scrub: 0.85`).
- Lenis lerp `0.09` on desktop wheel. `prefers-reduced-motion: reduce` kills Lenis, pans, and scales; scenes become still crossfades.

## Windows

| id | progress | camera |
|---|---|---|
| S01 | 0.00–0.12 | scale 2.05 → 1.08, origin `50% 58%` |
| S02 | 0.12–0.32 | scale 1.38, `translateX 12.4% → -12.4%` (workshop → harbor) |
| S03 | 0.32–0.46 | scale 1.02 → 1.26, origin `50.8% 78%` (river) |
| S04 | 0.46–0.69 | push into portal `50% 75%`; clip S04-B; then transformed plate |
| S05 | 0.69–0.88 | origin botanical `v~0.94` → eye `(0.476, 0.300)` |
| S06 | 0.88–1.00 | `clip-path` circle from silver `(0.50, 0.50)` |

## Match-cuts (from `docs/ASSET-MAP.md`)

- S02 tracer end `(0.968, 0.700)` meets S03 river head `v = 0.700`. Tracer SVG uses the **same transform** as its plate.
- S04-A portal `{ x: 0.500, y: 0.750, r: 0.06375 }`. S04-B starts scaled/translated so its chamber sits in that circle, then fills the frame.
- S05 catchlight `(0.468, 0.292)` → S06 point `(0.50, 0.50)`.

## Layers (back → front)

plates → mercury tracer → Bayer dither (S04 cut only) → 5.3% press mat + hairline → grain 8.5% `overlay`.

## Bans

No `<video>`. No copy, captions, or labels inside `.pin`. Do not import `public/refs/rId60.jpg`. Do not `ScrollTrigger.create({ pin: true })` per scene. One overlay grain, not per-plate grain.

## Assets

Public URLs must be prefixed with `import.meta.env.BASE_URL` (`/silver-chronicle/` in production). Helpers live in `src/motion/timeline.js` (`plate`, `svgUrl`, `grainUrl`).
