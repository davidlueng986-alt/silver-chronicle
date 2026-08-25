# Reform: camera, sequence, and how we finish it

**Date:** 26 August 2026  
**Status:** **SUPERSEDED by `docs/04-V3-PLAN.md`.** Keep for history. The gilt gallery frame and `river_silver_v01.jpg` night blob were **wrong reads** of the human. Fish-tide and Photopea-extract habits in this file are still useful.

**Why this exists:** v1 looked like six posters crossfading with a white scribble on top. Pear.no feels like cinema because the *shot* is designed. We were scaling JPEGs. This file is the shot list, the new mercury language, the frame, the resolution bar, and the orchestrator/subagent loop until it is actually mind-blowing.

---

## 0. What was wrong (audit of v1)

| Feedback | v1 failure | Reform |
|---|---|---|
| 1. Photopea unused | Layers were whole JPEGs. No extracted droplet, fish, river, frame. | Every moving thing is a Photopea cut-out with a clean plate under it. |
| 2. SVG tracer is trash | A 1px white path on a 16:9 plate reads as a UI lasso, not mercury. | **Kill SVG tracers.** Mercury is a **painted/photographed liquid**: a droplet sprite + a silver-river plate. |
| 3. Fish bioaccumulation | Fish was a still crop. | On scroll, mercury **colour rises through the body** (belly → gill → head), like stain developing in the flesh. |
| 4. Opening | Macro on a blob sitting on a dish. No hero. | Camera **locks onto a teardrop of mercury** and follows it into a silver river, then into a **picture-scroll that opens**. |
| 5. Camera not Hollywood | `scale()` and `translateX` on full plates. | Named shots: macro lock-off, tracking follow, crane-out, truck, dolly-through-frame, rising fill. |
| 6. Full screen hurts viewing | Pin was 100vw × 100dvh of painting. | The film lives **inside a museum picture frame** on a dark gallery wall. Never edge-to-edge. |
| 7. Resolution too low | ~1280×720 WhatsApp-grade. | Masters **3840×2160** (S02 wider). Web plates long-edge **2560–3840**. |
| Video effects now allowed | Old invariant “no video language.” | **GSAP + CSS + extracted layers** do the “film.” Optional short Imagine video only if a still+GSAP shot fails audit. Reverse-scroll must still work, so prefer GSAP over baked mp4. |

**Still forbidden:** human-health scene (`rId60`), bitten silver discs, generated text in the painting, iGEM-wiki template.

---

## 1. The object the viewer sits in

```
[ dark gallery wall ]
    [ ornate wooden / gilt PICTURE FRAME  ]   ← always visible, physical
        [ mat / linen rebate ]
            [ FILM WINDOW  ~16:9 ]            ← all camera work happens here
```

- Desktop: frame inset so the painting is roughly **78–86% of viewport width**, vertically centered. Side wall + shadow remain.
- The frame is a **generated painting of a frame** (not a 8px CSS border). Photopea extracts: `frame_front` (with inner hole transparent) over `frame_shadow`.
- Grain and dust live on the **glass** (in front of the film), at low opacity.
- Reduced-motion: stills inside the same frame; no tracking.

This is how people actually look at art. Pear.no’s luxury is a *plate in a press*. Ours is a *painting in a gallery*. Full-bleed was the amateur move.

---

## 2. Reformed story (what you see, in order)

Mercury is one substance that **changes body**: drop → river → stain in flesh. Never a line, never a coin.

### Act A — The chase (new prologue)

**Shot A1 — Lock-off macro (progress 0.00–0.08)**  
A single **teardrop of elemental mercury**, water-drop anatomy: round belly, tapered top, continuous meniscus, dense, slightly asymmetric. It hangs in museum dark. Lamp catchlight on the left, indigo in the core.  
**Camera:** extreme close-up, droplet is 40–60% of the film window. Almost no movement. Hollywood product-hero. Hold.

**Shot A2 — Tracking follow (0.08–0.18)**  
The drop falls / slides. **The camera is glued to the droplet** (the droplet stays near frame-center; the *world* streams past). Table, lamp, brass, stone become parallax streaks.  
**How:** Photopea PNG of the drop on transparent. GSAP `motionPath` on a 2.5D stack: far wall (slow), table (medium), droplet (locked), highlight sprite (faster). This is a follow-cam, not “we pan a poster.”

**Shot A3 — Silver river (0.18–0.30)**  
The drop meets a **painted silver river** — liquid metal occupying a riverbed, reflections of cliffs and sky, still oil-paint, **not** a white stroke and **not** chrome foil wrapping the whole valley.  
**Camera:** as they join, crane up and truck *along* the river toward the horizon, then toward a point of light: a framed object.

**Shot A4 — Picture scroll (0.30–0.42)**  
The river delivers us to a **physical scroll / gallery painting** standing in the dark: rolled or closed, ornate, the historical mural printed on it.  
**Camera:** decelerate, settle, front-on, like a visitor stopping.  
**Then it opens:** the scroll unrolls **left → right** (or triptych doors part). We **dolly through the opening** until the mural becomes the world inside the frame. This is the door into Act B.

### Act B — Inside the opened painting (old S02–S06, new cameras)

**Shot B1 — Historical truck (0.42–0.55)**  
Inside the unrolled mural: workshop → sluice → harbor. Camera trucks laterally with real parallax (FG trunks faster than harbor). Mercury is the **river of silver already in the painting**, not a superimposed line.

**Shot B2 — Valley crane (0.55–0.66)**  
Match the mural’s water to the industrial valley’s silver river. Crane down the watershed (origin on the river, scale 1.02 → ~1.35). Smoke is a separate Photopea layer drifting a few pixels.

**Shot B3 — Under the water (0.66–0.78)**  
Push through the river surface into the cutaway, then through the circular chamber. Two microbial plates (neutral silver → teal-edged) revealed by a **rising mask**, not a dissolve soup.

**Shot B4 — The fish, mercury rising (0.78–0.92)**  
The altarpiece. Camera slowly pushes onto the predator. **The body fills with mercury colour from below:** ventral line → gut → gill plate → head, as if bioaccumulation were a tide. Small fish stain earlier and lighter; the predator stains last and heaviest.  
**How:** Photopea-aligned pair: `fish_natural` + `fish_mercury` (same pose). GSAP `clip-path: inset()` or a gradient mask whose `y` is tied to local progress. Not a CSS filter slapped on the JPEG.

**Shot B5 — Threshold (0.92–1.00)**  
Match the fish-eye catchlight to a silver point in the aperture. Pull back until we see **the picture frame again from outside** (we have left the painting). Clip expands to a quiet field. Pin releases.

---

## 3. Camera grammar (Hollywood, still reverse-scrollable)

Every move is a **named shot**, implemented as GSAP properties of layers, not one transform on a JPEG.

| Name | Film meaning | GSAP / CSS |
|---|---|---|
| Lock-off | Hold. Let the subject exist. | scale 1.0, almost no translation |
| Follow-cam | Subject glued to a screen point; world moves opposite | droplet `x,y` near 50%/42%; BG `x,y` = −k · path |
| Crane-out | Rise and reveal | `y` down on BG, scale 1.2 → 1.0 |
| Truck | Lateral through a mural | FG 1.6×, MG 1.0×, BG 0.4× `x` |
| Dolly-through | Enter the painting | frame scale 1 → 1.4, inner plate scale 0.92 → 1, clip from the scroll’s opening |
| Rising fill | Bioaccumulation | mask bottom → top on the mercury fish plate |
| Match-cut | Shared geometry | same UV on last frame of A and first of B |

**Easing:** playhead stays critically damped (`scrub: 0.7–0.9`, Lenis ~0.08). Shots use `cubic-bezier(.22,.61,.36,1)`. No bounce, no `back.out`.

**Hold air:** each shot has 8–12% of its window with almost no camera change. Pear.no’s luxury is the hold. Hollywood still holds before the move.

**What we will not do:** Ken Burns on every still; stacked section pins; a white SVG “explainer line”; autoplaying mp4 as the only camera (breaks reverse). If we use Imagine video, it is a **texture inside the frame** (water, smoke), never the scroll driver.

---

## 4. New / required plates (Imagine)

Generate even if the human did not name the file.

| ID | What | Why |
|---|---|---|
| `drop_hero` | Isolated teardrop mercury, dark void, 1:1 then 16:9 hero | Follow-cam subject |
| `drop_highlight` | Same drop, stronger lamp catch | Separate FX layer |
| `river_silver_a3` | 16:9 painted silver river in a dark valley, oil on linen | Replaces SVG; A3 tracking plate |
| `scroll_closed` | Physical historical scroll / closed painting in dark gallery | A4 object |
| `scroll_open_mid` | Same object half-unrolled | Opening in-between (or GSAP clip on one wide mural) |
| `frame_ornate` | Baroque/Northern wood-gilt frame with **transparent center** | Always-on window |
| `gallery_wall` | Dark museum wall, barely visible | Behind the frame |
| `s05_fish_mercury` | Same fish pose as current altarpiece, flesh stained silver-teal from belly up, full at head | Rising fill |
| `s02–s06` **reprints** | Same compositions, **3840-class** museum prints | Resolution |

Style lock remains cleaned S03 (umber, indigo, linen, mineral mute). Droplet and river must match that metal: `#D5DCE0` with umber/indigo in the darks, **no CGI ball, no bitten disc**.

---

## 5. Photopea (mandatory this time)

Parent agent runs Photopea. Subagents cannot.

For each moving piece:

1. Open the Imagine master.  
2. Duplicate. Isolate subject (`run_script` selection / mask).  
3. Export **transparent WebP/PNG**.  
4. Reconstruct the hole on a **clean plate**.  
5. Save PSD under `masters/psd/`.

Minimum extracts:

- `drop.png` (alpha)  
- `river_silver.png` (alpha, for overlay on valley water)  
- `frame_front.png` (alpha hole)  
- `s05_fish.png` + `s05_fish_mercury.png` (identical bounds)  
- `s03_smoke.png` if it reads  
- Scroll body vs. rollers if the unroll needs it  

If a cut has JPEG halo at 200%, redo the mask. Do not ship a rectangular JPEG as a “droplet.”

---

## 6. Engine rewrite (subagent)

Kill `MercuryTracer.jsx` (the white line). New tree:

```
src/stage/PictureFrame.jsx    // gallery + ornate frame + film window
src/camera/rig.js             // named shots, progress → transforms
src/shots/A1_Macro.jsx
src/shots/A2_Follow.jsx
src/shots/A3_River.jsx
src/shots/A4_ScrollOpen.jsx
src/shots/B1_History.jsx
src/shots/B2_Valley.jsx
src/shots/B3_Sediment.jsx
src/shots/B4_FishTide.jsx     // rising mercury fill
src/shots/B5_Threshold.jsx
```

Stage height: **900–1100vh** (prologue needs air). Pin still 100dvh; **film window is not full viewport**.

Fish tide: two `<img>` stacked, mercury plate `clip-path: inset(${100 - t*100}% 0 0 0)` or a mask-image gradient whose stop is `t`. Small-fish layer fills at t=0.25–0.55; predator 0.45–0.95.

---

## 7. Resolution pipeline

1. Imagine 16:9 (and 1:1 for the drop).  
2. Photopea document **3840×2160** (S02: 5120×1700 or 3840×1280). Place the approved plate, inpaint/continue linen in the overscan if needed.  
3. Export web: AVIF/WebP long edge **2560** min, **3840** if weight allows.  
4. Never `resize_document` a 1280 JPEG and call it 4K.

---

## 8. Who does what (until it is actually mind-blowing)

**Parent (director — this model)**  
- Write this file (done).  
- `image_gen` / `image_edit` for every new plate; inspect every output; iterate **one defect at a time**.  
- Photopea extracts.  
- Browser audit after every engine drop: droplet follow, no white line, frame present, fish fill, resolution, reverse scroll.  
- If a shot is not mind-blowing: **do not ship**. Name the shot, name the defect, generate or extract again, send the engine subagent a punch list. Loop.

**Subagent — engine**  
- Implement the framed stage + named cameras from this file.  
- No SVG mercury.  
- Wire assets as they land in `public/art/`.  
- Never `npm create`. Write files first.

**Subagent — review** (after a playable build)  
- Watch 0→1 and 1→0.  
- Checklist: frame, follow-cam, silver river is a picture, scroll opens, fish tide, no rId60, no text, no full-bleed.  
- Return pass/fail per shot.

**Stop condition (all must pass)**  
- A stranger understands: drop → river → opened painting → world → fish filling with metal.  
- Nobody asks “what is that white line.”  
- The painting never touches the browser chrome.  
- Reverse scroll undoes the fish tide and the follow-cam.  
- Plates do not look like WhatsApp.  
- Director would not be embarrassed next to pear.no’s *camera intention* (we are more kinetic than they are; we must be as *deliberate*).

---

## 9. Progress windows (starting numbers, tune by eye)

| Shot | progress | feel |
|---|---|---|
| A1 Macro hold | 0.00–0.08 | breath |
| A2 Follow the drop | 0.08–0.18 | tracking |
| A3 Silver river truck | 0.18–0.30 | crane + truck |
| A4 Arrive + open scroll | 0.30–0.42 | settle, then dolly-through |
| B1 History | 0.42–0.55 | lateral |
| B2 Valley | 0.55–0.66 | crane down |
| B3 Sediment | 0.66–0.78 | push |
| B4 Fish tide | 0.78–0.92 | slow push + rising fill |
| B5 Threshold | 0.92–1.00 | match, pull back to frame |

---

## 10. Immediate next actions

1. Parent generates `drop_hero`, `river_silver`, `frame_ornate`, `scroll_closed`, `s05_fish_mercury`.  
2. Parent Photopea-extracts drop, frame hole, fish pair.  
3. Subagent starts framed stage + A1–A4 with placeholders, kills SVG tracer.  
4. Swap real extracts in.  
5. Browser audit. Fail shots go back to Imagine or Photopea. Repeat until §8 stop condition.
