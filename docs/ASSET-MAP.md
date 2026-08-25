# Asset map — normalized UV (0–1)

Registration space is the **full raster** of each desktop plate as shipped in `public/art/desktop/`, origin top-left, `u` right, `v` down. Plates are 16:9 (S03 is 1360×752; others 1280×720). SVG viewBox is `1600×900` (also 16:9). Stretch the SVG to the same box as the plate (`width: 100%; height: 100%` of the image stage). Do not UV-register to the inner painting after cropping the frame.

```
x = u * 1600
y = v * 900
```

A circle in this space is a true circle on the 16:9 plate. Radius is given as viewBox pixels and as a fraction of **width** (`r_u = r / 1600`). Pixel radius on a plate is `r_u * plateWidth`.

Stroke language (S02 / S03 tracers): `#D5DCE0`, fill none, `stroke-width="1.6"`, round caps and joins. One path each. Dash with `getTotalLength()` — do not assume `pathLength`.

---

## Files

| file | role |
|---|---|
| `public/grain.png` | 1024×1024 RGB, mean 128, seamless canvas tooth + plate grain. Tile at 7–10% opacity, `mix-blend-mode: overlay` or `soft-light`. Neutral. No vignette. |
| `public/svg/tracer-s02.svg` | `#tracer` — workshop vessel → sluice → harbor. Geom length ≈ 1590 px. |
| `public/svg/tracer-s03.svg` | `#tracer` — river head → viewer. Geom length ≈ 235 px. |
| `public/svg/portal-s04.svg` | `#portal` filled circle + `clipPath#portal-s04`. White = mask; hide the circle if the SVG is mounted as a layer. |

Registered to cleaned plates, not the WhatsApp refs. S02 tracer replaces the baked ribbon in `rId36.jpg`; it is **not** painted into `silver_s02_history_v01.jpg`.

---

## S02 tracer (match-cut tail)

Path is in the SVG. Engine only needs the terminals.

| | u | v | viewBox |
|---|---:|---:|---|
| start (alembic) | 0.102 | 0.528 | 163.2, 475.2 |
| end (harbor waterline, starboard) | **0.968** | **0.700** | 1548.8, **630.0** |

End sits on the large ship’s waterline at the right of the mural, heading off-frame as if the waterway continues.

---

## S03 river polyline

Mercury path on `silver_s03_valley_v01.jpg` (framed valley). Start = top of the painted river, between the town, **same v as S02 end**. Draws toward the viewer.

| # | u | v | viewBox | note |
|---|---:|---:|---|---|
| 1 | **0.508** | **0.700** | 812.8, **630.0** | river head / S02 match |
| 2 | 0.501 | 0.738 | 801.6, 664.2 | leaving the town gap |
| 3 | 0.484 | 0.796 | 774.4, 716.4 | left meander, still in water |
| 4 | 0.500 | 0.832 | 800.0, 748.8 | recross center |
| 5 | 0.518 | 0.868 | 828.8, 781.2 | right, foreground |
| 6 | 0.500 | 0.916 | 800.0, 824.4 | toward viewer, above the linen |

Geometric lower-third line is `v = 0.667` (y = 600). That cut falls in S03 town masonry and in the S02 hull, so both tracers lock to the **painted waterline `v = 0.700`** instead.

---

## S04 portal

Clip / mask for the microbial chamber on `silver_s04a_sediment_v01.jpg`. Lower center of the plate. No decoration.

| | |
|---|---|
| center | **u = 0.500, v = 0.750** |
| viewBox | `cx="800" cy="675" r="102"` |
| `r_u` (fraction of width) | **0.06375** |
| `r_v` (fraction of height) | 0.11333 |

JSON: `{ "x": 0.500, "y": 0.750, "r": 0.06375 }` with `r` in width-normalized UV.

S04-B (`silver_s04b_microbes_v01.jpg`) is a **zoom destination**, not this SVG. Its chamber is full-frame: center ≈ `(0.50, 0.50)`, `r_u` ≈ `0.21`. Push on S04-A until this portal fills the stage, then crossfade.

---

## S05 fish eye

From `silver_s05_altarpiece_v01.jpg` (cleaned triptych, natural eye). Large fish in the center arch, facing left. Eye slightly left of plate center, upper-center of the composition.

| | u | v | viewBox |
|---|---:|---:|---|
| eye center (pupil) | **0.476** | **0.300** | 761.6, 270.0 |
| iris radius `r_u` | **0.017** | | r = 27.2 |
| catchlight | **0.468** | **0.292** | 748.8, 262.8 |

JSON: `{ "x": 0.476, "y": 0.300, "r": 0.017 }` — iris, width-normalized. Catchlight is the match-cut point toward S06’s silver (S06 point is plate-center `(0.50, 0.50)` on `silver_s06_threshold_v01.jpg`).

---

## Match-cuts (UV)

| from | to | lock |
|---|---|---|
| S02 tracer end | S03 river #1 | `v = 0.700` (y = 630). S02 `u → 0.968` (right); S03 `u = 0.508` (center). Height match, not x match. |
| S03 water, foreground | S04-A river surface | S03 #6 `v ≈ 0.92` is near-camera water; S04-A surface sits in the upper half of that plate (`v ≈ 0.20–0.42`). Camera pitch, not a shared UV. |
| S04-A portal | S04-B chamber | same clip circle; scale until S04-B’s circle is the frame. |
| S05 catchlight | S06 silver point | `(0.468, 0.292)` → `(0.50, 0.50)`. |

---

## Grain

`public/grain.png` — 1024×1024, RGB, mean **128**, std ≈ 9.3, tileable (FFT grain + period-8 linen, wrapped fibers). Seed `20260826` in `masters/imagine/_make_press_assets.py`. Do not colorize. One overlay for the whole scroll.
