# V4 North Star — Silver Chronicle

**This document replaces v1–v3.** Written 2026-08-26 after the human chose a 4-act director script, pear.no cream gutters (not a gilt frame), and component-generated plates (not the six legacy JPEGs).

## Film

A scroll-driven 4-act oil-painting film. The protagonist is a **slender liquid-mercury ribbon**.

| Act | Beat |
|---|---|
| 1 | Droplet falls ~3s → crash zoom into a full silver meniscus. Title on the hold. |
| 2 | Zoom-out + pan-right: the silver screen is revealed as a slender ribbon weaving lab → sluice → harbor. |
| 3 | Ribbon docks as a bottom silver track. 2.5D underwater. Small fish fills belly→back; mid fish eat-hit to 35–75%; giant fills to 100% metal. |
| 4 | Match-cut: fish silhouette locked. Ocean becomes a Dutch still-life table. Same metallic fish on a porcelain plate. Steam. CTA. |

## Frame

**Not** a baroque gilt postage stamp. **Not** fullscreen hard-crop.

- Well ≈ 70% width (`15vw` gutters)
- Cream parchment `#FAF8F5`
- Halftone / stipple feathered edges (pear.no red-oval gutters)
- Painting bleeds into paper. No gold hairline, no oak frame.

## Art rules (anti-slop)

1. **Do not use the six legacy plates** (`silver_s01`…`s06`, night mercury lakes, altarpiece, gilt frames).
2. Generate **by component**, then composite in CSS/GSAP. Isolated subjects on dark/linen beat whole-scene generations.
3. Style lock: Northern Renaissance / Dutch oil on aged linen, visible weave, muted umber-indigo, museum side-light, slightly imperfect brush. No CGI chrome, no extra silver coins/discs, no fake glyphs, no text in the painting.
4. The ribbon already lives *inside* the history studies. Do not replace it with a 2px white SVG stroke. Do not invent a night mercury-blob landscape.
5. New plates must match the same mineral palette. Audit every generation; reject and reroll on slop tells.
6. Fish for Act 3/4: strict side profile, one connected silhouette, smooth belly line, so a CSS `clip-path` can fill belly→back. Giant silhouette is shared with Act 4 (match-cut lock).
7. Photopea is for masks / keys / stipple / layer splits — not for inventing new rooms.

## Camera

- Crash zoom is short and steep (`power4.in`, origin on the droplet core). Do not Ken-Burns a single JPEG.
- Pull-back + truck needs overscan (history strip is a 3-panel triptych, ~5:1).
- Hold after every violent move. Titles only on holds.
- Match-cut: **do not move the fish**. Swap only background, light, plate, steam.
- Eat hits: 0.1s hitch on the camera parent, not a full-screen pause.

## Engine

Vite + React 19 + GSAP ScrollTrigger + Lenis. Sticky `100dvh` stage, `1080vh` track, `scrub: 0.55`. Animate `transform` / `opacity` / `clip-path` only. Direct GSAP → DOM, no per-frame React state.

Reverse scroll must undo the film (except the eat hitch, which does not replay backward).

## Forbidden

Gilt frames, white SVG tracers, Ken Burns on 1280px JPEGs, night mercury puddles, new museum halls / mine shafts, plastic CGI fish, canvas dither that trips “this is a game”, human-health gore plates, generated text inside the painting.

## Done looks like

A stranger scrolls: a silver drop falls → the world is a meniscus → it pulls back into a painted ribbon through history → the ribbon becomes a gauge → three fish fill with metal → the same giant fish is dinner, still 100% mercury. Cream paper on the sides. No white line. No postage-stamp frame.
