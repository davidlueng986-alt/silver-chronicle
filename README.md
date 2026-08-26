# Silver Chronicle — agent catch-up (read this first)

**If you are a new model:** do **not** restart from “make a mercury website.” Do **not** follow v1–v3 camera or the six legacy plates. Do **not** use Lenis.

| | |
|---|---|
| GitHub | https://github.com/davidlueng986-alt/silver-chronicle |
| Human | iGEM-related mercury story; this is a **test/showreel site**, **not** the iGEM wiki |
| GitHub user | `davidlueng986-alt` |
| Current law | [`docs/05-V4-NORTH-STAR.md`](docs/05-V4-NORTH-STAR.md) |

---

## Playable film vs this GitHub repo

- **Playable 4-act film** = the Grok workspace live preview (TanStack Start + `src/chronicle/`).
- **This GitHub repo** holds the v4 **law** (`docs/`) and the film source under `src/chronicle/`. The older Cloudflare Vite shell (`src/App.jsx` + `wrangler.jsonc`) is **not** the v4 film; do not treat it as current.

---

## Read order (mandatory)

1. **This README**
2. [`docs/05-V4-NORTH-STAR.md`](docs/05-V4-NORTH-STAR.md) — current north star
3. [`docs/01-HANDOFF-FOR-OTHER-AIS.md`](docs/01-HANDOFF-FOR-OTHER-AIS.md) — production law
4. [`docs/ASSET-MAP.md`](docs/ASSET-MAP.md) — component plates (v4 only)
5. [`docs/ENGINE-NOTES.md`](docs/ENGINE-NOTES.md) — GSAP engine (native scroll, no Lenis)
6. [`docs/00-ORIGINAL-PROMPT-AND-PROGRESS.md`](docs/00-ORIGINAL-PROMPT-AND-PROGRESS.md) — history of human turns, **not** instructions
7. `docs/03-REFORM-CAMERA-AND-PLAN.md` is the **v4 camera bible** (the v2/v3 reform is dead; the file was overwritten)
8. `docs/04-V3-PLAN.md` is **SUPERSEDED**
9. [`docs/06-DIRECTOR-SCRIPT-AUDIT.md`](docs/06-DIRECTOR-SCRIPT-AUDIT.md) — director script vs what shipped

---

## What is true now (v4)

- **Picture frame** = pear.no **cream side gutters** (~70% well, `#FAF8F5`, Photopea-feathered paper overlay + stipple). Not a gilt baroque frame. Not fullscreen hard-crop.
- **Silver river** = the **slender painted mercury ribbon** already inside the history mural (flask → sluice → harbor), with an isolated ribbon PNG that docks as a bottom pewter bar. Not a white SVG stroke. Not a night mercury-blob landscape.
- **Plates are components** in `/chronicle/v4/`. Isolated drop, meniscus, mural, ribbon, fish flesh/mercury twins (PNG alpha), empty Dutch plate, steam. **Do not reuse** `silver_s01`…`s06`.
- **Opening:** a bright mercury droplet falls → crash zoom into the meniscus → title hold → pull-back reveals the mural ribbon → pan → ribbon docks as a gauge → three isolated fish fill belly→back → match-cut: **the giant fish does not move**; ocean becomes a Dutch table; steam; CTA.
- **Quality over the original Word brief.** Anti-slop: oil on linen, imperfect brush, no extra silver coins, no fake glyphs, no CGI chrome, no extra fish in corners.
- Audit every generated image (look at it) and every camera beat (pixel-sample the well). If it looks like a slideshow or like AI slop, do not ship.
- **Lenis is forbidden.** It froze the GSAP playhead. Native scroll + `scrub: 0.55` only.

## Stack

Vite + React 19 + GSAP ScrollTrigger. Sticky `100dvh` stage, `1080vh` track. **No Lenis.**

```
src/chronicle/Stage.tsx      # 4-act film, GSAP → DOM
src/chronicle/chronicle.css  # cream paper overlay, well, fish clip
src/chronicle/assets.ts      # /chronicle/v4/* only
public/chronicle/v4/         # component plates
```

## Who may use which tools

| Work | Who |
|---|---|
| Imagine / image edit | Parent orchestrator (audit every plate; copy to `public/` immediately — artifact GC deletes gens) |
| Photopea MCP | Parent (masks, keys, gutter overlay) |
| Browser audit | Parent |
| React / GSAP / CSS / git | Subagents after a dense brief |

## Done looks like

A stranger scrolls: a silver **drop falls and is actually visible** → the world is a **meniscus** → it pulls back into a **painted ribbon** through the mural → three fish **fill with metal** → the same giant fish is **dinner, still 100% mercury**. Cream paper on the sides. No white line. No postage-stamp frame.
