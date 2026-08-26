# Engine notes — v4

## Stack

- Vite + React 19 + TanStack Start
- GSAP 3 + ScrollTrigger + `@gsap/react`
- **Native document scroll. No Lenis.**

Lenis + `autoRaf: false` froze `ScrollTrigger` progress at 0 in Playwright and in the live preview. Do not reintroduce it unless you also wire `scrollerProxy` **and** prove with a JSON dump that `self.progress` moves.

## Stage

- `.sc-track` height `1080vh`
- `.sc-pin` sticky `100dvh`
- One GSAP timeline, `scrub: 0.55`, `invalidateOnRefresh: true`
- Drop uses `xPercent: -50` so GSAP does not clobber CSS centering
- Eat hitch in `onUpdate`, forward-only (`self.direction === 1`)
- Steam loop plays only after progress `0.84`

## Frame

- Full-bleed well, cream **paper overlay** (`gutter.png`, Photopea feather) + CSS stipple on the gutters
- Captions live on the cream, not over the oil
- Mobile: gutters shrink (`7–10vw`)

## QA

```
node scripts/qa-scroll.mjs
```

Twelve beats (`seq-v4-00` … `seq-v4-11`). After shooting, **pixel-sample the well** (mean RGB + variance). If void and fall are the same color, the drop is invisible again.

Do not trust a cream-frame screenshot caption. The gutters dominate the JPEG; crop the well.

## Forbidden

Per-frame React state, Lenis, canvas dither HUD, CSS scroll-snap fighting scrub.
