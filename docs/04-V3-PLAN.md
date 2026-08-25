# v3 plan — gutters, falling drop, real silver river, out-of-the-box camera

**Date:** 2026-08-26  
**Status:** **canonical.** Supersedes `docs/03-REFORM-CAMERA-AND-PLAN.md` wherever they fight (especially the gilt frame and the night mercury-blob “river”).

The human asked: pack the conversation, write a plan after *deeply* thinking, confirm we know what they mean. This file is that plan.

---

## 1. Yes — this is what they mean

Three corrections, in their words:

### A. Picture frame = pear.no **side gutters**

Reference (do not visit pear.no):  
`docs/references/pear-no-side-gutters-circled.png`

They circled **left and right** of a **full-viewport** living painting. The painting *is* the screen. The “frame” is **in-world margin**: cream paper, floorboards, wood — so the golden sphere (for them) / our mercury (for us) sits in the middle with air. Hairline registration, not furniture.

v2 built a **baroque oak+gold frame on a dark gallery wall** with the film in a hole. That was a misread of “full screen is not okay.” They meant: don’t stretch the *subject* to the glass. They did **not** mean: shrink the movie into a postage stamp.

**v3 frame**

- Viewport = the plate (full height, `object-fit: cover` or a 16:9 plate that fills).
- Left/right **12–20%** of width is authored **paper/wood/void of the same painting** (generate it into the plate, or as two side layers that match).
- Optional 1px registration lines at ~5% like pear.no.
- **Delete** `PictureFrame` gilt overlay as the primary look. `frame_front.png` may be reused later as a *prop inside* a shot (a painting on a wall), not as the app chrome.

### B. Silver river = the **white SVG’s path**, painted

In v1 the engine drew a white stroke on S02 (vessel → sluice → harbor) and S03 (valley river). They called it trash and asked for a **generated silver river photo** instead.

Wrong deliverable: `public/art/desktop/river_silver_v01.jpg` — a **different** night landscape with a mercury puddle.

**Right deliverable:** liquid mercury **in the original beds**:

| Plate | Where the metal lives |
|---|---|
| `silver_s02_history_v01.jpg` | Along the old tracer: alembic/vessel → wooden sluice → water toward the harbor |
| `silver_s03_valley_v01.jpg` | The **central valley river** (the one we turned into dark water) filled with cohesive elemental mercury, following the banks |

Camera can *ride* that metal (follow-cam on the river surface) because it is a **picture of mercury**, not a line.

### C. Opening, in order (literal)

1. **Droplet falls for a few seconds** (a fall, not a hover).  
2. **Then** the historical scroll **appears**.  
3. **Then the camera moves to** that scroll.  
4. The scroll **slowly unrolls**.  
5. **Then** later chronicle (now including the painted silver river on S02/S03, sediment, fish tide, threshold).

v2 A1–A2 crossfaded a hanging drop onto the wrong river painting. That is not this sequence.

---

## 2. Why the camera still feels cheap

We treated six restorations as the whole world and *panned them*. Pear.no (and any Hollywood title) **builds shots**: new angles, new set pieces, holds, then a committed move.

v3 rule: **the six restored plates are Act II interiors.** Act I (fall → appear → approach → unroll) is **new art**, not S01 still-life or the night blob.

Out of the box (allowed to invent plates):

| Shot | New art (examples) | Camera |
|---|---|---|
| Fall 1 | Drop at top of a tall dark shaft, lamp catch | Lock, then **downward accelerate** (drop stays framed; shaft streaks up) |
| Fall 2 | Mid-fall: motion-blurred walls / parchment edges rushing | Follow-cam + **smear layer** (Imagine a streak plate, Photopea-extract, opacity by velocity) |
| Fall 3 | Drop hits / skims a surface, splash held | Smash-zoom or match on the highlight |
| Appear | Empty dark → scroll **fades/assembles** in the middle distance | Hold. The drop can already be gone or become a bead on the floor |
| Approach | Same gallery, several distances (wide → medium → fill) | **Dolly in**. Parallax: wall slow, scroll fast. Not `scale` on one JPEG if we can author 2–3 distances |
| Unroll | **Front-on** scroll whose paper is in the **same plane as S02** (fix the perspective paste) | Slow clip or sequenced unroll frames; then we are *inside* S02 |

DOF/blur: generate **blurry background plates** and a sharp drop; stack them. Do not CSS-blur a 1280 JPEG and call it cinema.

Resolution: every **hero plate 16:9 at 2560–3840**. Imagine, then Photopea 3840×2160 master. Never upscale WhatsApp as the only step.

---

## 3. Shot list (progress, tune by eye)

Stage ~**1200vh**. One sticky pin. GSAP scrub. Reverse still undoes if everything is a function of progress. “A few seconds” of fall = enough scroll that at a normal wheel it *feels* like 2–4s (hold air in the window).

| id | progress | What |
|---|---|---|
| F1 | 0.00–0.06 | Hold: drop exists, top of shaft |
| F2 | 0.06–0.14 | **Fall.** Follow-cam. Streaks. |
| F3 | 0.14–0.18 | Impact / settle / drop leaves or beads |
| S1 | 0.18–0.24 | **Scroll appears** (materialize / lights up) |
| S2 | 0.24–0.32 | **Camera moves to the scroll** (dolly) |
| S3 | 0.32–0.44 | **Slow unroll** into S02 mural |
| C1 | 0.44–0.56 | Inside history. **Silver river** along old SVG path. Truck. |
| C2 | 0.56–0.66 | Valley. **Silver river in the real riverbed.** Crane. |
| C3 | 0.66–0.78 | Sediment → microbes |
| C4 | 0.78–0.92 | Fish; mercury **rises through flesh** |
| C5 | 0.92–1.00 | Threshold |

Side gutters: every full-frame plate (or the CSS stage) keeps left/right air.

---

## 4. Art to generate (parent / Imagine)

Do **not** keep using `river_silver_v01.jpg` as the silver river.

| New file | Purpose |
|---|---|
| `drop_hero` reprint, **no bite**, tight silhouette | Fall subject |
| `drop.png` re-key after reprint | Sprite |
| `shaft_bg_sharp` / `shaft_bg_blur` | Fall environment, 16:9 or taller |
| `streak_plate` | Motion smear, Photopea-extracted |
| `scroll_appear_wide` | Scroll as a small object in a dark hall, **front-on-ish** |
| `scroll_medium` | Closer, same axis |
| `scroll_front_paper` | Paper nearly filling gutters, **same plane as S02** so unroll doesn’t paste |
| `s02_mercury_river` | S02 mural with **mercury in sluice/harbor path**, no SVG, no coins |
| `s03_mercury_river` | S03 valley, **mercury in the central river only**, following banks |
| Side-gutter extensions | Cream/wood fields if a plate is too tight |
| High-res reprints of C3–C5 | 2560+ |

Photopea (parent): extract drop (no hole in the metal), extract river **alpha** from s02/s03 mercury plates if we need a separate flowing layer, extract fish pair (already have `silver_s05_fish_mercury_v01.jpg`), extract streak.

---

## 5. Engine (subagent)

- Remove gilt `frame_front` as chrome. Stage = full viewport plate + optional hairlines + **side gutter layers**.
- Implement F1–F3, S1–S3, C1–C5 as named shots.
- Fall: drop sprite locked in frame; backgrounds translate **up** fast (camera falling).
- Appear: opacity/scale of scroll prop; drop gone or tiny.
- Approach: interpolate between wide/medium/close scroll plates **or** one plate with a long dolly if art isn’t ready — but prefer three distances.
- Unroll: clip on `scroll_front_paper` / S02 in the **same quad**.
- C1/C2: use mercury-river plates, **zero SVG**.
- C4: keep flesh-band `tideClip`.
- Do not `npm create`. Write files, then build.

---

## 6. Loop until it is actually good

After each drop:

1. Parent generates/fixes art (bite, river-on-the-right-plate, high-res).  
2. Photopea extracts.  
3. Subagent wires cameras.  
4. Parent browser-audits **F2 fall, S1 appear, S2 approach, S3 unroll, C1 silver path**.  
5. If any shot looks like a sticker or a postage stamp, punch-list and repeat.

**Stop when:** drop falls; scroll appears; camera goes to it; it unrolls; mercury is a **river picture on the original path**; gutters match the red ovals; no white line; no gilt app-frame; fish tide still works; plates don’t look like WhatsApp.

---

## 7. Mapping from v2 (don’t redo blindly)

| v2 | v3 |
|---|---|
| Gilt `PictureFrame` | Kill as chrome; gutters instead |
| A1 hanging drop | Keep drop asset; put it in a **fall** |
| A2 drop sticker on `river_silver_v01` | Don’t. Fall ≠ that JPG |
| A3 truck on wrong river | Replace with C2 on **s03 mercury river** |
| A4 unroll on perspective crate | Rebuild with **front-on scroll** + appear/approach |
| B1–B5 | Keep as C1–C5; B1/B2 need mercury-in-bed plates |
| SVG tracer | Stays dead |
| Fish tide | Keep |

---

## 8. Immediate next actions (after this pack is on GitHub)

1. Parent: Imagine **bite-free drop**, **s02 mercury-in-sluice**, **s03 mercury-in-valley-river**, **front-on scroll**, **shaft/fall plates**.  
2. Parent: Photopea extract drop + river alphas.  
3. Subagent: gutter stage + F/S/C shot graph.  
4. Audit. Loop.
