# Handoff — Silver Chronicle v4 (current law)

This file **replaces** the v1–v3 handoff. If a previous model told you to restore gilt frames, Ken Burns, Lenis, or `silver_s01`–`s06`, ignore it.

## What this is

An iGEM-adjacent **showreel**, not the wiki. A 4-act scroll film: mercury drop → history ribbon → trophic fish fill → match-cut dinner.

## Do this

1. Read root `README.md` then `docs/05-V4-NORTH-STAR.md`.
2. Only use plates in `public/chronicle/v4/`. Components, not whole-scene posters.
3. Native scroll + GSAP ScrollTrigger `scrub: 0.55`. **Never add Lenis.**
4. Generate by component. Audit the actual image. Copy Imagine output into `public/` in the same turn (artifact GC deletes files).
5. Match-cut: keep the giant mercury fish node; swap only `.sc-uw` / `.sc-table`.
6. Frame = cream `#FAF8F5` paper gutters (~70% well), feathered. Not gilt.

## Do not do this

- Revive v3 rooms (shaft, hall, night mercury lakes)
- White SVG mercury tracers
- Ken Burns on a 1280px JPEG
- Extra fish in corners
- Dark droplet on dark void (the opening must **read**)
- Auth, database, iGEM wiki chrome
- Ask the human to run commands or open localhost

## Files that matter

```
src/chronicle/Stage.tsx
src/chronicle/chronicle.css
src/chronicle/assets.ts
public/chronicle/v4/
docs/05-V4-NORTH-STAR.md
docs/ASSET-MAP.md
docs/ENGINE-NOTES.md
```

`docs/00-ORIGINAL-PROMPT-AND-PROGRESS.md` is a diary. It is not a spec.
