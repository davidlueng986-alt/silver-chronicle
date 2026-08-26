# V4 North Star — Silver Chronicle

**This document replaces v1–v3.** Written 2026-08-26, revised the same day after a visual audit: the first v4 drop was invisible (dark on dark, leftover alpha), Lenis froze the playhead, and fish paintings with backgrounds broke the match-cut.

## Film

A scroll-driven 4-act oil-painting film. The protagonist is a **slender liquid-mercury ribbon**.

| Act | Beat |
|---|---|
| 1 | A **bright** droplet falls → crash zoom into a full silver meniscus. Title **Silver Chronicle** on the hold. |
| 2 | Zoom-out + pan-right across the **original history mural** (flask → sluice → harbor). Isolated ribbon PNG tracks, then docks. |
| 3 | Ribbon becomes a bottom pewter bar. 2.5D underwater. Isolated fish: small fills belly→back; mid eat-hit to 35–75%; giant fills to 100% metal. |
| 4 | Match-cut: **do not move the giant fish**. Ocean → empty Dutch plate. Same metallic fish. Steam. CTA. |

## Frame

**Not** a baroque gilt postage stamp. **Not** fullscreen hard-crop.

- Well ≈ 70% width (cream paper overlay from Photopea + CSS stipple)
- Cream parchment `#FAF8F5`
- Feathered edges (pear.no red-oval gutters)
- Painting bleeds into paper. No gold hairline, no oak frame.
- Captions sit **on the cream**, museum-label ink, not white text over the painting.

## Art rules (anti-slop)

1. **Do not use the six legacy plates** (`silver_s01`…`s06`, night mercury lakes, altarpiece, gilt frames).
2. Generate **by component**, then composite in CSS/GSAP. Isolated subjects on dark linen beat whole-scene generations.
3. Style lock: Northern Renaissance / Dutch oil on aged linen, visible weave, muted umber-indigo, museum side-light, slightly imperfect brush. No CGI chrome, no extra silver coins/discs, no fake glyphs, no text in the painting, **no extra fish in corners**.
4. History is the **user's mural**, edited to strengthen the painted ribbon. Do not invent a night mercury-blob landscape. Do not replace the ribbon with a 2px white SVG.
5. Copy every Imagine result into `public/chronicle/v4/` **immediately** — the artifact folder garbage-collects.
6. Fish for Act 3/4: strict side profile, one connected silhouette, smooth belly, PNG alpha. Giant silhouette is shared with Act 4.
7. Table for Act 4 is an **empty plate**. The fish layer is the dinner.
8. Photopea is for masks / keys / gutter overlay — not for inventing new rooms.
9. Audit by **looking**. Pixel-sample the well; do not trust a cream-frame screenshot summary.

## Camera

- Crash zoom is short and steep (`power4.in`, origin on the droplet core). Do not Ken-Burns a single JPEG.
- Pull-back + truck across the 16:9 mural (`xPercent ~ -42`). The mural already contains the three scenes.
- Hold after every violent move. Titles only on holds.
- Match-cut: **do not move the fish**. Swap only background, light, plate, steam.
- Eat hits: 0.1s hitch on the camera parent, not a full-screen pause.

## Engine

Vite + React 19 + GSAP ScrollTrigger. **No Lenis** (it froze `self.progress` at 0). Sticky `100dvh` stage, `1080vh` track, `scrub: 0.55`. Animate `transform` / `opacity` / `clip-path` only. Direct GSAP → DOM, no per-frame React state.

Reverse scroll must undo the film (except the eat hitch, which does not replay backward).

## Forbidden

Gilt frames, white SVG tracers, Ken Burns on 1280px JPEGs, night mercury puddles, new museum halls / mine shafts, plastic CGI fish, canvas dither that trips “this is a game”, human-health gore plates, generated text inside the painting, Lenis, leftover extra fish, dark-on-dark opening drops.

## Done looks like

A stranger scrolls: a silver drop **falls and can be seen** → the world is a meniscus → it pulls back into a painted ribbon through history → three fish fill with metal → the same giant fish is dinner, still 100% mercury. Cream paper on the sides. No white line. No postage-stamp frame.
