# Asset map — v4 components only

All live paths are under `/chronicle/v4/`. The six `silver_s0*` JPEGs are **dead** and must not be referenced.

| Token | File | Role |
|---|---|---|
| drop | `drop.png` + `drop.jpg` | Isolated mercury bead (radial-masked). Act 1. |
| macro | `macro.jpg` | Full-frame meniscus. Crash target. |
| history | `history.jpg` | User mural, ribbon strengthened. Act 2 pan. |
| ribbon | `ribbon.png` | Isolated pewter stream on alpha. Tracks, then docks. |
| uw | `uw.jpg` | Dark underwater field. Act 3. |
| fish_small / `_hg` | `fish_small.png` + `fish_small_hg.png` | One trout, flesh + mercury twins. |
| fish_mid / `_hg` | `fish_mid.png` + `fish_mid_hg.png` | One carp, twins. |
| fish_giant / `_hg` | `fish_giant.png` + `fish_giant_hg.png` | One large fish. Shared with Act 4. |
| table | `table.jpg` | Empty porcelain plate, lemon, pewter. No fish. |
| steam | `steam.png` | Isolated wisps. |
| gutter | `gutter.png` | Photopea cream paper with feathered well. |

`lab.jpg` / `sluice.jpg` / `harbor.jpg` are studies, not live layers. The mural already contains those three scenes.

## Generation contract

- Dutch / Northern Renaissance oil, aged linen, museum sidelight.
- One subject. No extra fish, coins, glyphs, or captions in the painting.
- Fish: strict side profile, smooth belly, so `clip-path: inset()` can fill belly→back.
- After Imagine returns, **copy into this folder before the next generation**. Artifact GC is real.
- Key dark grounds to PNG alpha (flood from corners). Drop also uses a CSS radial mask.
