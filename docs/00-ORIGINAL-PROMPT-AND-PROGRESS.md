# Original prompts + what has already happened

**Purpose of this file:** survive context limits. This is a factual log of what the human asked and what the orchestrator already did. It is not a style guide.

**START HERE if you are a new agent:** repo `README.md`, then `docs/04-V3-PLAN.md`. This log is the conversation. `01-HANDOFF-FOR-OTHER-AIS.md` is partly stale vs v3 (gilt frame, night-blob river).

**Repo:** https://github.com/davidlueng986-alt/silver-chronicle  
**Local path:** `C:\Users\daive\Desktop\silver-chronicle`  
**Source Word brief:** `C:\Users\daive\Downloads\Mercury_Grok_Build_Production_Context.docx` (dated 25 August 2026)  
**Unpacked source JPEGs:** `public/refs/*.jpg` (copied from the docx) and originally `C:\Users\daive\Downloads\mercury_unpacked\word\media\`  
**GitHub account used:** `davidlueng986-alt`  
**Conversation language:** the human asked for Traditional Chinese replies in the first two turns; the start-work command is English. Docs for other AIs are English.

---

## Human messages (verbatim intent, reconstructed)

### Turn 1 — understand the brief

The human attached `Mercury_Grok_Build_Production_Context.docx` and asked (paraphrase of the original, which mixed English and a request for Traditional Chinese):

> Can you understand through this doc? I just want to do animation for an iGEM wiki website to introduce mercury pollution. Some photos are in the docx. Respond in Traditional Chinese.

They did **not** yet ask to build. They wanted comprehension.

### Turn 2 — planning stage, pear.no, orchestrator

> current no need video (just use image + svg), and we are inspired from https://pear.no/ (You can use subagent to explore it now in planning stage btw). So you are required to do these and provide the final product of a website that can show the animation (not iGem website just test and to show the animation), also you can use photopea mcp and github mcp (with git). The primary goal is I want a mind-blowing and non-ai-slop feel extremely high quality immersive animation. So you will be the main orchestrator and give all the task with as much context you can give to subagent (You can review and tell them improve). Now plan how to do it first (Planning stage). Response in traditional chinese.

Hard constraints from this turn:

- **No video.** Images + SVG only.
- Inspired by **pear.no** motion/craft, not a clone of their brand.
- Final product is a **test website that shows the animation**, not the iGEM wiki itself.
- Photopea MCP + GitHub MCP / git are allowed.
- Primary goal: **mind-blowing, non-AI-slop, extremely high-quality immersive animation**.
- Orchestrator + subagents with dense context and review loops.
- Planning first (this turn).

### Turn 3 — start work, quality over compliance, documents first

> No No No, don't limit to my local igem wiki template (You can use whatever framework as soon as the quality is best), ofc you can use GSAP or react. But before you start, I want you to push a document that save my original prompt and what you have do now (because context is limited), and a document that store what you think about it and this currently for other ai to understand and handle it. Also for image edit, it should be need more consistency (I don't want to see ai slop) and the resolution/quality should be adjusted. Now start the entire workflow. Remember the primary goal, also the plan and doc is not always prefect, if you find a good way to improve quality (Like other image way can reduce ai slop feel) but violate the doc/rule, just do it, I rather the mind blowing stuff that not following than trash but 100% follow. Understand my command, now start, my orchestrator.

Hard overrides from this turn:

- **Do not use** `C:\Users\daive\Desktop\igem-wiki` (Vite React starter). New project.
- Framework is free: React, GSAP, Lenis, whatever produces the best quality.
- **Push two documents first**, then start the full workflow:
  1. Original prompt + progress (this file).
  2. Thinking / current state for other AIs (`01-HANDOFF-FOR-OTHER-AIS.md`).
- Image edits need **more consistency** and **higher resolution / quality**.
- **Quality beats the production brief.** If a method violates the Word doc or the earlier plan but looks less like AI slop / more immersive, **do it**.
- Start now. Orchestrator owns the run.

---

## Production brief (from the Word doc) — compressed facts

Title: *Mercury Pollution Scroll Animation — Production Context Package for Grok Build*.

It is a **production contract** for one browser-based, **scroll-controlled** mercury-pollution animation. Incomplete until artwork is refined, layered, assembled into a responsive website, and verified in a real browser.

Intended stack in the brief (later overridden in part by Turn 3):

- Supplied images as composition references.
- Grok Imagine 2 for localized still edits, expansion, repair, clean plates.
- Photopea for retouch, masks, layer extraction, color unification, PSD, web export.
- The **website** is the camera / editor / motion system.

### Authority

1. Current user decisions (highest).
2. `grok_report (8)(1).pdf` (not in this workspace).
3. `Mercury_Animation_V1_The_Silver_Chronicle.docx` (not in this workspace).
4. Nine supplied JPEGs.

### Overrides the brief already made against earlier docs

- Classical museum-like **Silver Chronicle only**.
- **Delete** the entire human-health / body sequence. No nervous-system room, pregnancy, medical, dinner-table, bodily-damage montage.
- Story ends at aquatic biomagnification in a large predatory fish, then the project threshold.
- **Cancel** the recurring broken-crescent silver disc. No bitten / Pac-Man / cookie silver tokens.
- Grok Imagine 2, not GPT Image 2.
- Do **not** generate a full animation with image-to-video.
- Do **not** simulate a mercury droplet falling, colliding, exploding, splitting, merging, bouncing, or acting as a chrome ball.
- Opening may have **one** calm, physically grounded mercury pool. Later scenes use a controlled tracer, not repeated floating pools.
- Animation contains **no title, captions, labels, formulas, generated lettering, logos, or UI text**.
- Historical humans may remain; they are not the subject; no facial animation.
- Final deliverable is a **working website**, not only images/PSD.

### Narrative

`historical use → industrial release → river system → sediment + microbial transformation → aquatic food-chain concentration → project threshold`

Does **not** depict human symptoms.

### Sequence (brief)

Equivalent autoplay ~22s; primary interaction is **scroll-scrubbed and reversible**.

| Scene | Time | Scroll | Function | Method |
|---|---|---|---|---|
| S01 The Mercury Omen | 0–3s | 0–12% | Beautiful ominous elemental mercury | Macro pull-back; highlight; lamp flicker |
| S02 The Historical Scroll | 3–7s | 12–30% | Alchemy, gold, trade, industry | Ultra-wide horizontal track; FG wipes |
| S03 The Industrial Valley | 7–10.5s | 30–46% | Emissions enter a watershed | River-path match cut; crane/push |
| S04 Beneath the Water | 10.5–15.5s | 46–69% | Sediment + microbes transform | Surface-to-cutaway; portal; dither |
| S05 The Living Altarpiece | 15.5–19.5s | 69–89% | Biomagnification | Vertical track; signal density; fish-eye |
| S06 The Project Threshold | 19.5–22s | 89–100% | Hand off to project page | Fish-eye match cut; pull-back; clip-path |

Desktop track in brief: 560–620vh sticky 100vh stage. Mobile: 330–380vh. **Turn 3 allows changing this if quality needs it.**

### Palette

| Role | Hex |
|---|---|
| Charcoal black | `#171713` |
| Deep indigo | `#15284A` |
| Burnt umber | `#6D402B` |
| Aged parchment | `#C8B98F` |
| Tarnished gold | `#B09A61` |
| Mercury silver | `#D5DCE0` |
| Oxidized teal | `#54766E` |

Warm umber/gold → oxidized teal/indigo. Shared black point, muted saturation, paper texture, silver highlight logic.

### Mercury visual states

- S01: one low, thick, cohesive, slightly asymmetric pool in a shallow brass dish. Not a sphere, upright disc, bitten disc, floating ball, splash.
- S02: thin silver-leaf **SVG** tracer. Not baked glossy ribbon.
- S03: restrained silver reflection/tracer on part of the river. River is water, not chrome foil.
- S04: sparse tiny silver signals on sediment, faint teal edge near microbes.
- S05: density of tiny marks by trophic level; one natural fish-eye catchlight.
- S06: one small intact silver point aligned to the fish eye.

### Source image inventory (all ~1376×768 WhatsApp JPEGs)

| File | Role | Keep | Remove |
|---|---|---|---|
| `rId32.jpg` SRC-HERO | S01 | still life, brass dish, lamp, vial, table, lighting | upright bitten silver disc, smiley, border glyphs, fake lettering |
| `rId36.jpg` SRC-HISTORY-PANORAMA | S02 | three-zone chronology, trunks | baked silver ribbon, border glyphs; expand ~3:1 |
| `rId40.jpg` SRC-HISTORY-RIVER | optional S02 insert | fisherman, village, river, group | every silver disc, glyphs. **Default: omit for pacing.** |
| `rId44.jpg` SRC-INDUSTRIAL-VALLEY | S03 **style lock** | valley, industry, town, trees, smoke, river path | broken fragments, glyphs, chrome river |
| `rId48.jpg` SRC-SEDIMENT-CUTAWAY | S04-A | landscape + cutaway, roots, teal zone, circular portal | chrome river sheets, silver arrows, side symbols |
| `rId52.jpg` SRC-MICROBIAL-CHAMBER | S04-B | circle, roots, engraved microbes | five silver discs, diagram marks |
| `rId56.jpg` SRC-FOOD-CHAIN | S05 | triptych, big fish, schools, botanical panels | human hand, fishing line, chrome eye, tokens |
| `rId60.jpg` SRC-HUMAN-EXCLUDED | **FORBIDDEN** | — | do not edit, layer, import, or transition through this |
| `rId64.jpg` SRC-THRESHOLD | S06 | dark field, rounded aperture, membrane, negative space | broken disc, generic cells/atoms/molecules |

### Motion policy from the brief (quality may override)

Allowed: oil-lamp flicker, thin smoke, subtle water reflection, sparse sediment particles, one gill, SVG highlight/tracer.

Forbidden in brief: face/mouth/blink/speech/walk, multiple figures moving, swimming fish frame-by-frame, morphing mercury pools, AI-reinvented architecture.

**No full-screen AI video as the primary animation** — this matches Turn 2 (no video) and still stands.

### Gates from the brief

- **Gate A:** S01 pool + S03 valley share texture/black point/metal highlight.
- **Gate B:** browser prototype S03 → S04-A → S04-B (river align, sediment push, portal, signal switch) before extracting every remaining scene.
- **Gate C:** full still set S01–S06, no excluded human scene, no broken tokens.
- **Gate D:** full website both directions, desktop+mobile, reduced-motion, optimized assets, real browser preview.

---

## What the orchestrator already did (before this start-work turn)

1. Unpacked the docx (pandoc missing; used zip + Python). Extracted full text + 9 JPEGs.
2. Read every scene’s required Photopea groups, Imagine prompts, and acceptance lines.
3. Visually inspected all 9 images.
4. Reverse-engineered **https://pear.no/** in Chrome DevTools:
   - Vite + React 19 + Tailwind 4.
   - **No GSAP, no Lenis, no Three.** Custom `scrollY` playhead + rAF.
   - `.stage` 5350vh desktop / 7300vh mobile; `.pin` `position:sticky; height:100dvh; overflow:clip`.
   - Wheel hijack desktop lerp ~0.085; native scroll on touch / reduced-motion.
   - WebGL compositor + Bayer dither + SVG stroke-draw + feTurbulence ink + registration grid that is **occluded by subjects**.
   - They **do** use video + webp frame sequences. **We must not**, per Turn 2.
5. Spawned a research subagent; it confirmed the same craft model and warned against GSAP-pin slideshows, Ken Burns, global grain PNG, Inter/Playfair kits, and `video.currentTime = progress`.
6. Wrote a plan (sticky pin, vanilla JS, no React/GSAP). Human **abandoned the plan UI** then sent Turn 3, which **explicitly allows React + GSAP** and forbids using the local igem-wiki template.
7. GitHub user confirmed: `davidlueng986-alt`. Repos exist (`iGem_Game`, `life-circuit-chengwan`, etc.). `Desktop/igem-wiki` is an unused Vite React starter — **do not build in it**.
8. Created GitHub repo `davidlueng986-alt/silver-chronicle` and this docs pair as the first push.

---

## Explicit non-goals that still stand

- Not the iGEM wiki HTML. This is a **test / showreel site** for the animation.
- No human-health sequence (`rId60.jpg` is radioactive).
- No invented biotech claims, gene circuits, team logos, or molecular models in S06.
- A single mp4 as the **scroll driver** is still a bad idea (breaks reverse). GSAP/CSS video-*effects* and optional Imagine clips as textures were **allowed from Turn 6**.

---

## Primary goal (repeat until it hurts)

A **mind-blowing, non-AI-slop, museum-grade immersive scroll animation**. If a rule in the Word file, the old plan, or this log blocks that, **break the rule**. Keep the story, keep no-health-horror, keep no-bitten-discs. Everything else is negotiable in favor of craft.

---

## Turns after the first docs push

### Turn 4 — orchestrator only, subagents do the work

Human: parent must **only delegate and review**; always use subagents; give them more context. Continue.

What happened: engine subagents hung on `npm create vite` (killed, rewritten). SVG tracers + grain shipped then **rejected**. Imagine plates for S01–S06. Local Vite+GSAP v1 with **white SVG mercury path**. GitHub repo filled with engine + art.

### Turn 5 — seven-point kill of v1

Human feedback (abridged):

1. You did not use **Photopea MCP** for layout.
2. SVG is trash (white line). Prefer a **generated photo of a silver river**.
3. Fish: on scroll, mercury **colour rises through the body** (bioaccumulation).
4. Opening: camera follows a **water-drop-shaped silver droplet**, then to silver river, then a **picture scroll that unrolls**, then later stuff.
5. Camera not mind-blowing vs pear.no; Hollywood.
6. Add a picture frame; full screen is not okay to view.
7. Resolution too low.

Also: video *effects* allowed (Photopea extract + GSAP/CSS). Generate any missing Imagine assets. Audit until mind-blowing. **Write** the reformed camera + plan.

What happened: `docs/03-REFORM-CAMERA-AND-PLAN.md`. Photopea used (frame hole, 3840 PSD, drop key). Imagine: drop, gilt frame, night mercury-blob river, crate-scroll, fish mercury stain. v2 engine: gilt frame chrome, A1–B5 shots. Browser audit: frame yes, SVG gone, fish tide yes; drop bite; A4 paste; follow-cam sticker; 1280px.

**Director later learned #2 and #6 were misread** — see Turn 8.

### Turn 6 — only subagents write code

Continue as tech lead. Subagents built v2 framed engine.

### Turn 7 — punch list on v2

Larger A1 drop, harder A2 travel, A4 mural clipped to scroll paper, fish tide on flesh. Commit `c0f60ab`. Audit: those four mostly pass; still not Hollywood.

### Turn 8 — pack context + correct frame + correct river + true opening (THIS TURN)

Human:

- Pack conversation + data to GitHub; **README so another agent can 100% catch up**.
- Frame style = screenshot `Pictures/Screenshots/螢幕擷取畫面 2026-08-26 053611123.png` (copied to `docs/references/pear-no-side-gutters-circled.png`). **Red ovals = left/right gutters of a full-viewport painting.** Do **not** visit pear.no again.
- “Silver river” = the river/path of the **original white SVG**, not `river_silver_v01.jpg`.
- Droplet **falls a few seconds** → historical scroll **appears** → camera **moves to** the unrollable scroll → **slowly unrolls** → later stuff.
- Camera still bad; **don’t limit to these few photos**; think out of the box.
- Unfinished defects remain (bite, A4 perspective, no motion blur/DOF, 1280px).
- Deeply think and **write a plan document**.

**v3 plan:** `docs/04-V3-PLAN.md`. This is now the north star.
