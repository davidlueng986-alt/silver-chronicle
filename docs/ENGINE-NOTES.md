# Engine notes — v2 (gilt frame) — **stale vs v3**

**v3 plan (`docs/04-V3-PLAN.md`) kills this chrome:** the oak+gold `frame_front.png` postage stamp is **not** pear.no. Pear.no = full-viewport painting with **side gutters** (see `docs/references/pear-no-side-gutters-circled.png`). Silver river is **not** `river_silver_v01.jpg`; it is mercury painted on the old SVG path on S02/S03.

The rest of this file describes **what the code on `main` actually does today**, so you can delete/replace it on purpose.

---

# Engine notes — v2 (gilt frame, current code)

Vite + React 19 + GSAP ScrollTrigger + Lenis. One sticky pin. Reverse scroll undoes every camera, clip, mask, and fade because all of them are functions of a single `progress` in `[0, 1]`.

Dev URL with the Pages base: `http://localhost:5173/silver-chronicle/`.

```
npm install --no-fund --no-audit
npm run dev
npm run build
```

Public URLs use `import.meta.env.BASE_URL` (`/silver-chronicle/`). Helpers live in `src/camera/rig.js` (`plate`, `fx`, `ASSETS`).

This file replaces the v1 engine (full-bleed stills + white SVG tracer). Spec: `docs/03-REFORM-CAMERA-AND-PLAN.md`.

## Stage

- Gallery wall is `#171713`. The painting never goes full-bleed.
- `.stage` is `1000vh`. `.pin` is `position: sticky; top: 0; height: 100dvh; overflow: clip` and flex-centers the picture.
- `.film-window` is 16:9, `width: min(84vw, calc(78vh * 16 / 9))`. Camera work happens only here.
- `frame_front.png` sits on top of the film window. Its transparent hole is mapped to the film box (`FRAME_HOLE` in `rig.js`). The film plays in the hole.
- ScrollTrigger is **not** `pin: true`. It scrubs `0→1` on `.stage` (`start: top top`, `end: bottom bottom`, `scrub: 0.85`).
- Lenis lerp `0.08` on desktop wheel. `prefers-reduced-motion: reduce` kills Lenis and named cameras; shots become stills inside the same frame.

## Tree

```
src/App.jsx
src/stage/PictureFrame.jsx
src/camera/rig.js
src/shots/A1_Macro.jsx … B5_Threshold.jsx
src/styles/museum.css
```

`MercuryTracer.jsx` is deleted. No SVG mercury.

## Windows

| Shot | progress | camera |
|---|---|---|
| A1 Macro | 0.00–0.08 | lock-off; tight `drop.png` 64–70% of film height, centered |
| A2 Follow | 0.08–0.18 | drop glued at 50%/40%; river `x ±18%`, `y ±14%`, scale 1.15→1.55 |
| A3 River | 0.18–0.30 | `river_silver_v01.jpg` truck + crane, origin on the river |
| A4 Scroll | 0.30–0.42 | mural clip-path grows from the scroll paper, then dolly until s02 fills the film |
| B1 History | 0.42–0.55 | s02 lateral truck, scale 1.38, `x 12.4% → -12.4%` |
| B2 Valley | 0.55–0.66 | s03 crane down, scale 1.02 → 1.35, origin `50.8% 78%` |
| B3 Sediment | 0.66–0.78 | s04a push into portal; s04b → s04tx rising mask |
| B4 Fish tide | 0.78–0.92 | mercury clip rises through predator flesh (`y 55%→15%`), not the triptych sky |
| B5 Threshold | 0.92–1.00 | s06 circle clip from silver point; picture-frame pullback |

Each shot holds 8–12% of its window with almost no camera change (`holdAir`). Easing is `cubic-bezier(.22,.61,.36,1)` (`filmEase`).

## Layers (back → front)

gallery wall → film plates / drop sprite → Bayer dither (B3 only) → glass gradient → grain 8.5% `overlay` (on the glass) → `frame_front.png`.

## Bans

No `<video>` as the scroll driver. No copy inside `.pin`. Do not import `rId60`. Do not `ScrollTrigger.create({ pin: true })` per scene. No SVG tracer. No full-bleed plate.

## Assets

| path | role |
|---|---|
| `/art/fx/drop.png` | transparent mercury teardrop |
| `/art/fx/frame_front.png` | ornate frame, transparent opening |
| `/art/desktop/drop_hero_v01.jpg` | painted drop plate (preload) |
| `/art/desktop/river_silver_v01.jpg` | silver river photograph/painting |
| `/art/desktop/scroll_closed_v01.jpg` | physical scroll object |
| `/art/desktop/silver_s02…s06` | Act B plates |
| `/art/desktop/silver_s05_fish_mercury_v01.jpg` | rising-fill pair for B4 |
