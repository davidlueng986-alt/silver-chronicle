# Handoff for other AIs — Silver Chronicle

Read `00-ORIGINAL-PROMPT-AND-PROGRESS.md` first for the human’s words and the Word-brief facts. This file is **how to think and how to continue**.

If you are a new model in this repo: you are continuing an orchestrated production. Do not restart from a blank “make a cool mercury website.”

**Stop. Read `README.md` then `docs/04-V3-PLAN.md`.** This handoff file still has useful recipes (S03 style lock, Imagine prefix, Photopea) but **§2 “no video” and the gilt-frame architecture are stale.** Video effects are allowed. The gilt `frame_front.png` app chrome is a **misread** of pear.no. The night `river_silver_v01.jpg` is the **wrong river**.

---

## 1. Who this is for

Any later Grok / Claude / GPT / local agent that inherits this workspace after context compaction.

**Human:** wants a showreel website of a mercury-pollution introduction animation (iGEM-related subject, **not** the iGEM wiki page).

**You:** either the orchestrator or a specialist (art, motion, Photopea, review). The original orchestrator is Grok 4.6 in Grok Build, with Imagine (`image_gen` / `image_edit`), Photopea MCP, GitHub MCP, Chrome DevTools, and subagents that **cannot** call Imagine or Photopea.

---

## 2. North star (overrides every other doc)

> I would rather have mind-blowing work that breaks the spec than trash that follows it 100%.

Keep these **invariants** even when breaking other rules:

1. **No video** as the animation. Stills + SVG (+ tiny CSS/canvas FX).
2. **No human-health / body-horror scene.** Never touch `public/refs/rId60.jpg`.
3. **No bitten / crescent / Pac-Man silver discs.** Mercury changes *form* per scene.
4. **No generated text, formulas, logos, captions inside the painting.**
5. Story order: history → industry → river → sediment/microbes → food chain → threshold.
6. Feels like a **living museum painting**, inspired by pear.no’s *craft*, not its pears/copy/WebGL films.

Everything else — framework, scroll length, WebGL-or-not, 3:1 vs 16:9 panorama, GSAP vs custom rAF, exact 22-second mapping, “no GSAP” from the first plan — **may be discarded** if the result looks more expensive and less like AI slop.

---

## 3. What “non-AI-slop” means here

The source WhatsApp JPEGs already look like Northern-Renaissance / natural-history plates **with AI junk glued on**: bitten chrome coins, fake alchemical alphabets, smileys, chrome rivers, chrome fish eyes, a hand and fishing line, molecule doodles.

Slop is **not** “it was made with Imagine.” Slop is:

- Different canvas texture / black point / metal highlight per scene.
- Regenerating a scene from a text prompt and losing the composition.
- Global RGB split, overlay grain PNG, Inter + Playfair, Ken Burns, stacked GSAP *section* pins that slide like a marketing template.
- Morphing architecture, melting fish, extra objects the source did not have.
- Soft CGI chrome that ignores the painting’s light.
- Identical decorative motifs copy-pasted in foliage.
- Unreadable pseudo-glyphs.

**Craft that fights slop:**

- **Always `image_edit` the existing plate.** Never `image_gen` a scene from scratch unless the source is unusable.
- **S03 (`rId44.jpg`) is the style lock.** After it is cleaned, pass it as a second reference into every other scene’s edit so linen, pigment, lighting, and silver behavior match.
- One edit, one problem. If the disc is still bitten, only fix the disc. Do not “improve the whole painting.”
- After Imagine, **Photopea** removes leftover glyphs, rebuilds occlusion, unifies grade, extracts layers.
- Website adds **one** shared grain, **one** museum frame, **one** registration grid. Do not bake a unique AI border into every still.
- Motion is camera + SVG + masks. The painting stays still. Pear.no’s camera is almost dead; copy that.
- Prefer a slightly imperfect but identical world over a “prettier” new world.

### Image resolution / quality (Turn 3 requirement)

Source plates are **1376×768** WhatsApp compressions. They are not masters.

Target:

- Desktop web plates: long edge **2560–3840** px, AVIF + WebP fallback.
- S02 panorama: as wide as we can get (ideal ~3:1, long edge ≥ 5000). If the model cannot emit 3:1, a very sharp 16:9 mural that we pan inside is **better** than a mushy fake 3:1.
- Mobile: independent crops, long edge ~1280–1600, mercury/river/eye kept in the center third.

How to get there without inventing a new picture:

1. Clean at native composition via `image_edit`.
2. Second pass: same pixels, “museum large-format oil on aged linen, visible mineral pigment and canvas weave, no new objects.”
3. If dimensions stay small, build a larger canvas in Photopea (center the cleaned plate, extra linen around it) and `image_edit` to **continue the painting** into the overscan — not to restyle it.
4. Never upscale with Photopea `resize_document` as the only step (soft mush).

### Locked Imagine prefix (use unless a better local edit is obvious)

> Use the supplied image as a locked composition. Keep camera, perspective, architecture, object placement, figure silhouettes, light direction, brush texture, and hierarchy. This is a localized museum restoration, not a re-imagining. Northern Renaissance / Baroque living-painting; engraved natural-history detail; aged linen; mineral pigments; restrained oxidized teal, umber, indigo, tarnished gold, integrated mercury silver. No new objects, no text, no letters, no numbers, no glyphs, no logos, no UI, no photoreal CGI, no glossy stock-render, no broken-crescent silver discs.

Then add **one** surgical instruction.

---

## 4. Pear.no — steal the system, not the object

Live site: https://pear.no/ (Pear AS, Oslo). DevTools + a research subagent.

**Steal:**

- One sticky pin, one playhead (`progress = scrollY / (scrollHeight - innerHeight)`).
- Desktop wheel smoothing (lerp ~0.08–0.1). Touch = native scroll.
- Stillness default. Material cuts (Bayer / stipple / ring), not opacity soup.
- Registration grid **occluded by subjects** (draw rules only on flat sky/table/water).
- SVG `stroke-dashoffset` drawing.
- Shared paper/press grounds, not a new layout per scene.
- Loader: poster frame, then current+next assets. Never blank stage.

**Do not steal:**

- Their MP4 hero loops and 121-frame webp reels (human forbade video).
- Gilt pears, Flecha/GT fonts as identity, cerulean `#015186` as our sky.
- Full-screen WebGL film compositor (optional tiny WebGL later only if dither/grain is clearly better; stills remain DOM/CSS).
- Copy, FAQ cards, application form.

**Framework note:** the first plan said “no React, no GSAP” because pear.no is custom rAF. Turn 3 said **use React/GSAP if quality is better**. Decision for this run:

> **Vite + React + GSAP ScrollTrigger + Lenis.**  
> One pinned stage (not a pin per scene). GSAP scrubs a single timeline 0–1. Lenis provides the pear.no glide. React composes layers. This is allowed and preferred.

Anti-pattern: `ScrollTrigger.create({ pin: true })` on **each** scene section so panels slide up. That looks like a GSAP demo. Pin **once**.

---

## 5. Recommended architecture

```
Desktop/silver-chronicle/
  docs/                  you are here
  public/
    refs/                original WhatsApp jpegs (do not ship as hero)
    art/desktop/
    art/mobile/
    svg/
  masters/imagine/       Imagine outputs, gitignored if huge
  src/
    main.jsx
    App.jsx              pin stage + ScrollTrigger
    motion/timeline.js   scene windows, match-cut anchors
    motion/tracer.jsx    SVG mercury path
    motion/dither.jsx    Bayer canvas overlay
    scenes/S01.jsx … S06.jsx
    styles/museum.css    palette, frame, grain, grid
```

### Stage

```css
.stage { height: 700vh; }          /* longer than the brief 590vh; S02 needs air */
.pin   { position: sticky; top: 0; height: 100dvh; overflow: clip; }
```

Lenis on desktop; respect `prefers-reduced-motion` (5–6 crossfades, no pan, threshold ≤600ms).

### Layer stack (back → front)

1. Persistent museum frame + hairline grid (CSS; occlusion canvas optional)
2. Scene background
3. Midground
4. Subject
5. Foreground occluders
6. SVG mercury tracer / signal
7. Transition mask / Bayer dither
8. Local FX (lamp, smoke, one gill)
9. Persistent grain 7–10% opacity, mix-blend overlay/soft-light

### Scene windows (starting point; tune by eye)

| id | progress | motion |
|---|---|---|
| S01 | 0.00–0.12 | scale 2.1 → 1.12 on pool; masked highlight travel; lamp flicker |
| S02 | 0.12–0.32 | horizontal pan across mural; BG/MG/FG parallax; SVG tracer |
| S03 | 0.32–0.46 | match tracer to river; push down valley; FG trees 1.6× |
| S04 | 0.46–0.69 | river surface match; push into cutaway; portal align; dither S04B |
| S05 | 0.69–0.88 | vertical track plankton → small fish → predator; density overlays; end on eye |
| S06 | 0.88–1.00 | eye → silver point match-cut; clip-path reveal; release pin |

Match-cuts that must land:

- S02 tracer exit height/angle = S03 river
- S03 water surface = S04-A water
- S04-A portal = S04-B circle (same center, same diameter in normalized UV)
- S05 fish-eye catchlight = S06 silver point

### Mercury SVG

One path (or a small family) whose `stroke-dashoffset` is a function of progress. Silver `#D5DCE0`, thin, leaf-like, **not** a chrome ribbon baked into pixels. After S01 the pool does not travel.

### Performance

- Preload current + next scene only.
- AVIF primary, WebP fallback; transparent FG as WebP/PNG.
- Poster = cleaned S01.
- If an asset fails, keep last good frame; never white.

---

## 6. Scene edit recipes (orchestrator / Imagine)

Always start from `public/refs/`. S03 first (style lock), then S01 using S03 as reference, then the rest.

### S03 — Industrial Valley (`rId44.jpg`) — do this first

Remove every broken silver fragment and every border glyph. Keep cliffs, trees, left stacks, right metalworks, town, smoke, central river, dark museum light. River becomes dark physically believable water (muted gray-green / indigo) with a **subtle** cool current, not metal. Reconstruct banks behind tokens.

**Acceptance:** no tokens; industry readable; river is water; monumental path intact.

### S01 — Mercury Omen (`rId32.jpg`) + S03 as style ref

Replace the upright bitten disc with **one compact pool of elemental mercury sitting fully in the existing brass dish**: low, thick, gently convex, cohesive, slightly asymmetric, continuous meniscus. Reflects warm lamp from the left and indigo shadow. Hand-painted metal, oil brushwork, not CGI sphere. Remove smiley, glyphs, fake lettering, bite, levitation, splash, beads.

**Acceptance:** mercury touches the dish, reads as dense liquid, not a perfect circle, no missing piece, no symbols.

### S02 — Historical Scroll (`rId36.jpg`)

Pass A: delete silver ribbon + glyphs; reconstruct workshop/earth/harbor behind them; no replacement mercury object.  
Pass B: widen chronology left-to-right (workshop → mining/sluice → harbor/industry). Same horizon and light. Humans as small dignified silhouettes.

`rId40.jpg` is optional and **off by default**.

### S04-A (`rId48.jpg`)

Natural river surface consistent with S03. Remove chrome sheets, arrows, margin flasks. Keep roots, sediment, teal zone, centered circular portal. Darken grade toward S03.

### S04-B (`rId52.jpg`)

Remove five discs + diagram junk. Sparse tiny rounded silver signals stuck to sediment at the microbial boundary. Second **matched** state: identical geometry, only the signals gain a faint oxidized-teal edge. No DNA, no molecules, no glow ads.

### S05 (`rId56.jpg`)

Remove hand, line, chrome orb eye, lower-panel tokens. Natural fish eye + one small silver catchlight. Biomagnification = density of tiny integrated marks, not collars. Reduce cyan; add varnish warmth to match S03.

### S06 (`rId64.jpg`)

Remove broken disc and all cell/atom icons. One small intact silver point in the aperture, aligned to the S05 eye. Neutral membrane. No invented device / organism / logo.

---

## 7. Photopea MCP (orchestrator only)

Subagents in Grok Build typically **cannot** see Photopea. Do this in the parent.

Tools that exist: `open_file`, `create_document`, `get_layers`, `select_layer`, `duplicate_layer`, `group_layers`, `make_selection`, `export_image` (png/jpg/webp/psd/svg), `run_script` (ExtendScript; must `app.echoToOE(...)`), adjustments/filters.

Per scene, groups:

`00_REFERENCE / 01_BG / 02_MG / 03_SUBJECT / 04_FG / 05_MERCURY_OR_SIGNAL / 06_FX / 07_GRADE / 08_EXPORT_GUIDES`

Every cut-out object needs a reconstructed clean plate underneath. Check hair, branches, fins, roots, smoke at 200% for JPEG halo.

Export: opaque BG AVIF/WebP; transparent FG WebP; river/portal/eye masks as SVG or JSON `{x,y,r}` in normalized 0–1.

---

## 8. Orchestration pattern

| Owner | Work |
|---|---|
| Parent (this model) | Imagine, Photopea, GitHub, browser QA, reviews, integration |
| Subagent `general-purpose` | React/GSAP engine, SVG paths, performance, tests |
| Subagent `explore` | read-only repo questions |
| Review pass | reverse scroll, no text, no discs, match-cuts, 60fps, no blank frames |

Give subagents **this file + the timeline table + the file names + the bans.** Never “make it cinematic.”

Review questions after every drop:

1. Does reverse scroll undo every pixel?
2. Any letters, glyphs, bitten discs, chrome balls?
3. Does mercury change form, or is it a sticker?
4. Are cuts geometrically aligned?
5. Is the painting still, or are objects twerking?
6. Mobile: is the pool / river / eye in the safe center?

---

## 9. GitHub / preview

- Owner: `davidlueng986-alt`
- Repo: `silver-chronicle` (public) — https://github.com/davidlueng986-alt/silver-chronicle
- Pages target: `https://davidlueng986-alt.github.io/silver-chronicle/`
- Local: `C:\Users\daive\Desktop\silver-chronicle`
- `gh` CLI is **not** installed on this Windows machine. Use GitHub MCP (`create_or_update_file`, `push_files`) and/or `git` with the Windows credential manager.
- Vite `base` must be `/silver-chronicle/` for project Pages.

Do not commit 50MB PSDs if it will choke the repo; keep `masters/` gitignored and document paths.

---

## 10. Status snapshot (update this section when you finish a gate)

**Last update:** 2026-08-26 — **v3 plan is canonical** (`docs/04-V3-PLAN.md`, `README.md`). v2 gilt-frame engine is on `main` but the human rejected the frame model and the night-blob river. Do not polish those; replace them.

**2026-08-26 v3 pack**

- Human circled pear.no **left/right gutters** (not a wooden picture frame). Screenshot in `docs/references/pear-no-side-gutters-circled.png`.
- Silver river = **paint mercury on the original SVG path** on S02 sluice/harbor and S03 valley river. `river_silver_v01.jpg` is a wrong extra landscape.
- Opening must be: **drop falls a few seconds → scroll appears → camera moves to scroll → slow unroll → later**.
- Invent new fall/approach plates. Don’t only Ken Burns six JPEGs.
- Defects still open: drop PNG bite; A4 perspective paste; no motion-blur/DOF follow; ~1280 resolution.

| Gate | Status |
|---|---|
| Docs pushed | done (local; this file) |
| Vite+React+GSAP scaffold | done — one sticky pin, 700vh stage, Lenis + ScrollTrigger scrub 0–1 |
| Gate A art (S03 then S01) | v01 plates on disk (`public/art/desktop/silver_s0*_v01.jpg`) |
| Engine pin + 0–1 timeline | done — local `http://localhost:5173/silver-chronicle/` |
| Gate B S03→S04 | in engine (portal clip + dither); plates still ~1280 |
| Gate C remaining stills | v01 stills in the timeline; not final restorations |
| Gate D website + Pages | local engine only; not published |

**2026-08-26 engine drop**

- Source WhatsApp JPEGs moved off the Vite public root: `masters/refs/` (gitignored). Do **not** put them back in `public/`. Forbidden `rId60.jpg` must never ship in `dist/`.
- Engine: `src/App.jsx` + scenes S01–S06, SVG tracers, grain, 5.3% frame. No per-scene pins. No video. No stage text.
- QA hooks: `window.__lenis.scrollTo(y, { immediate: true })`, `window.__progress`.
- Remaining defects: scrollbar hidden in this pass; rId60 removed from public in this pass; art resolution still ~1280; S01 pool still a bit “blob on dish,” not perfectly nested; S05 lower-panel hole; S06 silver is a bit button-like.

When you complete a chunk, append a dated note here so the next model does not redo it.

---

## 11. Commands the human already gave you, in one line

Build a **test** museum scroll site (not iGEM wiki, not their local template) with **stills + SVG**, pear.no-level craft, React/GSAP allowed, Imagine consistency + resolution first, Photopea + GitHub, orchestrate specialists, and **optimize for mind-blowing non-slop even if that violates the Word contract**, except the invariants in §2.
