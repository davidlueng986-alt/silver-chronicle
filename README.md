# Silver Chronicle — agent catch-up (read this first)

**If you are a new model:** do **not** restart from “make a mercury website.” This repo is a mid-flight production. The human is unhappy with the current camera and with a **wrong interpretation** of two requests (picture frame, silver river). Your job is to continue from `docs/04-V3-PLAN.md`.

| | |
|---|---|
| Local | `C:\Users\daive\Desktop\silver-chronicle` |
| GitHub | https://github.com/davidlueng986-alt/silver-chronicle |
| Dev | `npm install && npm run dev` → http://localhost:5173/silver-chronicle/ |
| Human | iGEM-related mercury story; this is a **test/showreel site**, **not** the iGEM wiki, **not** `Desktop/igem-wiki` |
| GitHub user | `davidlueng986-alt` |
| Word brief | `C:\Users\daive\Downloads\Mercury_Grok_Build_Production_Context.docx` |

---

## Read order (mandatory)

1. **This README** — what is true *now*.
2. [`docs/04-V3-PLAN.md`](docs/04-V3-PLAN.md) — **current north star** (camera, sequence, frame, river). Written 2026-08-26 after the human corrected the director.
3. [`docs/00-ORIGINAL-PROMPT-AND-PROGRESS.md`](docs/00-ORIGINAL-PROMPT-AND-PROGRESS.md) — every human turn, verbatim intent.
4. [`docs/references/pear-no-side-gutters-circled.png`](docs/references/pear-no-side-gutters-circled.png) — pear.no screenshot, **red ovals on LEFT and RIGHT**. Do **not** visit pear.no again unless the human says so.
5. [`docs/ENGINE-NOTES.md`](docs/ENGINE-NOTES.md) — how the **current code** maps progress (v2, partly wrong vs v3 plan).
6. Older: `docs/03-REFORM-CAMERA-AND-PLAN.md` is **superseded** where it conflicts with v3 (especially the gilt museum frame).

---

## What the human wants (corrected)

### 1. “Picture frame” = pear.no **side gutters**, not a baroque gilt frame

The screenshot’s red circles mark the **left and right cream/paper/wood margins** of a **full-viewport painting**. Pear.no fills the browser; the *painting itself* has breathing room on the sides (floorboards, parchment). Hairline grid optional.

**Wrong (current v2):** a carved oak+gold picture frame floating on a dark gallery wall, film in a small hole (`frame_front.png`). That postage-stamp look is rejected.

**Right:** the artwork is full-bleed (or full-height). Side columns are **in-world paper/wood**, authored into the plates or as matching side layers — so the subject never slams into the browser chrome.

### 2. “Silver river” = the path of the original **white SVG**, not the night mercury-blob painting

Very early, the engine drew a **white SVG stroke** along:

- S02 historical mural: workshop vessel → mining sluice → harbor water
- S03 industrial valley: the central river

The human said that SVG was trash and to **generate a photo/painting of a silver river instead**. The director wrongly generated a **new night landscape** (`river_silver_v01.jpg`) with a mercury puddle. **That is the wrong river.**

**Right:** paint **liquid mercury occupying the original river/sluice course on S02 and S03** (and follow that same metal as a camera subject). Kill SVG strokes.

### 3. Opening sequence (be literal)

1. A **teardrop mercury droplet** (water-drop shape, silver) **falls for a few seconds**.
2. **Then** a **historical scroll appears**.
3. **Then the camera moves to** that scroll (it can unroll).
4. The scroll **slowly unrolls**.
5. **Then** the later chronicle (history / valley+silver river / sediment / fish mercury-tide / threshold).

Do not start inside a hanging drop that crossfades to a river painting. Fall → appear → move to → unroll → enter.

### 4. Camera must leave the six JPEGs

Do not only `scale`/`translate` the existing stills. Invent new plates, angles, 2.5D layers, motion-blur stills, follow-cams, dollies. Quality over the Word brief. Hollywood + pear.no *deliberation*.

### 5. Known unfinished defects (still true)

- Droplet PNG has a **bite** on the lower-left (keying), not a camera bug.
- A4 mural is frontal; scroll photo is perspective — miners look pasted.
- Follow-cam has translation but **no real motion blur / DOF follow**.
- Plates still **~1280px**. Need 2560–3840 masters.

---

## Invariants (do not break)

- Test site, not iGEM wiki, not `C:\Users\daive\Desktop\igem-wiki`.
- **No human-health scene.** `rId60.jpg` is forbidden (lives in gitignored `masters/refs/` only).
- No bitten/Pac-Man silver **discs** as a motif (the droplet is a *drop*, not a coin).
- No generated text/formulas/logos inside the film.
- Story: historical use → industry → river → sediment/microbes → food-chain concentration → threshold.
- Reverse scroll should undo motion if the driver is GSAP progress.
- Video *effects* (GSAP/CSS/layers; optional short Imagine video as texture) are **allowed**. A single mp4 as the scroll driver is still a bad idea (breaks reverse).

---

## Stack on disk (v2 code)

Vite + React 19 + GSAP ScrollTrigger + Lenis.

```
src/App.jsx                  # 1000vh stage, sticky pin, shots A1–B5
src/stage/PictureFrame.jsx   # WRONG frame model for v3 — replace
src/camera/rig.js
src/shots/A1_Macro.jsx … B5_Threshold.jsx
public/art/desktop/          # plates
public/art/fx/drop.png       # keyed droplet (has bite)
public/art/fx/frame_front.png  # gilt frame with hole — v3: stop using as the “pear frame”
```

`vite.config.js` `base: '/silver-chronicle/'`.

QA: `window.__lenis.scrollTo(y, { immediate: true })`, `window.__progress`.

---

## Who may use which tools

| Work | Who |
|---|---|
| `image_gen` / `image_edit` / Imagine video | **Parent orchestrator only** (subagents cannot) |
| Photopea MCP (extract, PSD, masks) | **Parent only** |
| Browser audit | Parent |
| React/GSAP/CSS, git, npm | Subagents, after a dense brief |
| Visiting pear.no | **Do not**, unless the human asks. Use the circled screenshot. |

Subagents: **never** `npm create vite` (it hangs). Write files first, then `npm run build`.

---

## What “done” looks like

A stranger watches: a silver **drop falls** → a **scroll appears** → camera **goes to it** → it **unrolls slowly** → we travel a **painted mercury river** that used to be the white SVG path → industry / sediment / **fish flesh fills with mercury from the belly up**. Side gutters like the red ovals. No gilt postage stamp. No white line. High-res. Reverse works.

If a shot is not mind-blowing, **do not ship**. Name the shot, fix art or camera, loop.
