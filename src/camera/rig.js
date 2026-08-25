export const BASE = import.meta.env.BASE_URL

export const plate = (file) => `${BASE}art/desktop/${file}`
export const fx = (file) => `${BASE}art/fx/${file}`
export const grainUrl = () => `${BASE}grain.png`

export const ASSETS = {
  drop: fx('drop.png'),
  frame: fx('frame_front.png'),
  dropHero: plate('drop_hero_v01.jpg'),
  river: plate('river_silver_v01.jpg'),
  scroll: plate('scroll_closed_v01.jpg'),
  s02: plate('silver_s02_history_v01.jpg'),
  s03: plate('silver_s03_valley_v01.jpg'),
  s04a: plate('silver_s04a_sediment_v01.jpg'),
  s04b: plate('silver_s04b_microbes_v01.jpg'),
  s04tx: plate('silver_s04b_microbes_transformed_v01.jpg'),
  s05: plate('silver_s05_altarpiece_v01.jpg'),
  s05hg: plate('silver_s05_fish_mercury_v01.jpg'),
  s06: plate('silver_s06_threshold_v01.jpg'),
}

export const WINDOWS = {
  A1: [0.0, 0.08],
  A2: [0.08, 0.18],
  A3: [0.18, 0.3],
  A4: [0.3, 0.42],
  B1: [0.42, 0.55],
  B2: [0.55, 0.66],
  B3: [0.66, 0.78],
  B4: [0.78, 0.92],
  B5: [0.92, 1.0],
}

export const UV = {
  dropLock: { u: 0.5, v: 0.42 },
  river: { u: 0.52, v: 0.74 },
  s03River: { u: 0.508, v: 0.78 },
  s04Portal: { u: 0.5, v: 0.75, r: 0.06375 },
  s05Eye: { u: 0.476, v: 0.3, r: 0.017 },
  s05Catch: { u: 0.468, v: 0.292 },
  s06Point: { u: 0.5, v: 0.5 },
}

/** Inner transparent hole of frame_front.png, UV of the full PNG. */
export const FRAME_HOLE = {
  left: 0.228125,
  top: 0.2125,
  width: 0.54765625,
  height: 0.55833333,
}

export const PRELOAD = [
  'drop.png',
  'frame_front.png',
  'drop_hero_v01.jpg',
  'river_silver_v01.jpg',
  'scroll_closed_v01.jpg',
  'silver_s02_history_v01.jpg',
]

export function clamp(x, a = 0, b = 1) {
  return Math.min(b, Math.max(a, x))
}

export function lerp(a, b, t) {
  return a + (b - a) * t
}

export function smoothstep(e0, e1, x) {
  const t = clamp((x - e0) / (e1 - e0))
  return t * t * (3 - 2 * t)
}

export function localProgress(p, start, end) {
  if (end <= start) return 0
  return clamp((p - start) / (end - start))
}

export function sceneOpacity(p, start, end, fade = 0.012) {
  const fadeIn = start <= 0 ? 1 : smoothstep(start - fade, start + fade * 0.4, p)
  const fadeOut = end >= 1 ? 1 : 1 - smoothstep(end - fade * 0.4, end + fade, p)
  return clamp(Math.min(fadeIn, fadeOut))
}

function bezierX(x1, x2, t) {
  const u = 1 - t
  return 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t
}

function bezierDx(x1, x2, t) {
  const u = 1 - t
  return 3 * u * u * x1 + 6 * u * t * (x2 - x1) + 3 * t * t * (1 - x2)
}

/** cubic-bezier(.22,.61,.36,1) */
export function filmEase(x) {
  const t0 = clamp(x)
  let t = t0
  for (let i = 0; i < 8; i += 1) {
    const d = bezierDx(0.22, 0.36, t)
    if (Math.abs(d) < 1e-6) break
    t -= (bezierX(0.22, 0.36, t) - t0) / d
    if (t < 0) t = 0
    else if (t > 1) t = 1
  }
  return bezierX(0.61, 1, t)
}

/** Hold the first/last fraction of a shot, ease the middle. */
export function holdAir(t, holdIn = 0.1, holdOut = 0.08) {
  const a = holdIn
  const b = Math.max(a + 1e-3, 1 - holdOut)
  if (t <= a) return 0
  if (t >= b) return 1
  return filmEase((t - a) / (b - a))
}

export function shotStyle(opacity, zIndex) {
  return {
    opacity,
    zIndex,
    visibility: opacity < 0.002 ? 'hidden' : 'visible',
  }
}

export function cam3d({ x = 0, y = 0, scale = 1, origin = '50% 50%' }) {
  return {
    transform: `translate3d(${x}%, ${y}%, 0) scale(${scale})`,
    transformOrigin: origin,
  }
}

export function lockOff(t, reduced, { scale0 = 1, scale1 = 1.028, origin = '50% 48%' } = {}) {
  if (reduced) return { transform: 'none', transformOrigin: origin }
  const s = lerp(scale0, scale1, filmEase(t))
  return { transform: `scale(${s})`, transformOrigin: origin }
}

export function followWorld(t, reduced) {
  const origin = '52% 70%'
  if (reduced) {
    return {
      far: cam3d({ scale: 1.12, origin: '50% 40%' }),
      mid: cam3d({ scale: 1.2, origin }),
      dropX: 50,
      dropY: 40,
      dropScale: 1,
      riverOpacity: 1,
    }
  }
  const k = holdAir(t, 0.06, 0.05)
  return {
    far: cam3d({
      x: lerp(7.2, -7.2, k),
      y: lerp(5.6, -5.6, k),
      scale: lerp(1.08, 1.28, k),
      origin: '50% 40%',
    }),
    mid: cam3d({
      x: lerp(18, -18, k),
      y: lerp(14, -14, k),
      scale: lerp(1.15, 1.55, k),
      origin,
    }),
    dropX: 50,
    dropY: 40,
    dropScale: lerp(1, 0.97, k),
    riverOpacity: 1,
  }
}

export function riverCam(t, reduced) {
  const originU = lerp(0.44, 0.58, holdAir(t, 0.1, 0.08))
  const originV = lerp(0.82, 0.64, holdAir(t, 0.1, 0.08))
  const origin = `${originU * 100}% ${originV * 100}%`
  if (reduced) return cam3d({ scale: 1.12, origin })
  const k = holdAir(t, 0.1, 0.08)
  return cam3d({
    x: lerp(3.5, -10, k),
    y: lerp(4, -7, k),
    scale: lerp(1.1, 1.36, k),
    origin,
  })
}

export function historyTruck(t, reduced) {
  const origin = '50% 52%'
  if (reduced) return cam3d({ scale: 1.18, origin })
  const k = holdAir(t, 0.1, 0.08)
  return cam3d({
    x: lerp(12.4, -12.4, k),
    y: 0,
    scale: 1.38,
    origin,
  })
}

export function valleyCrane(t, reduced) {
  const origin = '50.8% 78%'
  if (reduced) return cam3d({ scale: 1.08, origin })
  const k = holdAir(t, 0.1, 0.08)
  return cam3d({
    x: lerp(1.2, -2.4, k),
    y: lerp(2, -5, k),
    scale: lerp(1.02, 1.35, k),
    origin,
  })
}

export function fishPush(t, reduced) {
  const { u, v } = UV.s05Eye
  if (reduced) return cam3d({ scale: 1.12, origin: `${u * 100}% ${v * 100}%` })
  const k = holdAir(t, 0.08, 0.1)
  const ox = lerp(0.5, lerp(0.5, u, smoothstep(0, 0.75, k)), k)
  const oy = lerp(0.86, lerp(v, 0.38, smoothstep(0.72, 1, k)), k)
  return cam3d({
    x: 0,
    y: 0,
    scale: lerp(1.1, 1.58, k),
    origin: `${ox * 100}% ${oy * 100}%`,
  })
}

/** Predator flesh band on s05 plates (not predella, not arch sky). */
const FISH_FLESH = {
  top0: 55,
  top1: 15,
  bottom0: 45,
  bottom1: 42,
  left0: 32,
  left1: 30,
  right0: 32,
  right1: 27,
}

export function tideClip(t, reduced) {
  const fill = reduced ? (t > 0.2 ? 1 : 0) : holdAir(t, 0.06, 0.05)
  const top = lerp(FISH_FLESH.top0, FISH_FLESH.top1, fill)
  const bottom = lerp(FISH_FLESH.bottom0, FISH_FLESH.bottom1, fill)
  const left = lerp(FISH_FLESH.left0, FISH_FLESH.left1, fill)
  const right = lerp(FISH_FLESH.right0, FISH_FLESH.right1, fill)
  return `inset(${top}% ${right}% ${bottom}% ${left}%)`
}

/** Painted paper inside scroll_closed_v01.jpg (plate UV %). */
const SCROLL_PAPER = {
  tl: [50.2, 26.6],
  tr: [77.8, 22.2],
  br: [79.4, 61.4],
  bl: [48.6, 66.6],
}

function lerpPt(a, b, t) {
  return [lerp(a[0], b[0], t), lerp(a[1], b[1], t)]
}

function poly(tl, tr, br, bl) {
  return `polygon(${tl[0]}% ${tl[1]}%, ${tr[0]}% ${tr[1]}%, ${br[0]}% ${br[1]}%, ${bl[0]}% ${bl[1]}%)`
}

export function scrollBeat(t, reduced) {
  const settle = filmEase(smoothstep(0, 0.28, t))
  const unroll = reduced ? (t > 0.38 ? 1 : 0) : filmEase(smoothstep(0.16, 0.56, t))
  const enter = reduced ? (t > 0.62 ? 1 : 0) : filmEase(smoothstep(0.5, 0.76, t))
  const land = reduced ? (t > 0.84 ? 1 : 0) : filmEase(smoothstep(0.74, 0.99, t))

  const { tl, tr, br, bl } = SCROLL_PAPER
  const openTr = lerpPt(tl, tr, unroll)
  const openBr = lerpPt(bl, br, unroll)
  const full = { tl: [0, 0], tr: [100, 0], br: [100, 100], bl: [0, 100] }
  const clip = poly(
    lerpPt(tl, full.tl, land),
    lerpPt(openTr, full.tr, land),
    lerpPt(openBr, full.br, land),
    lerpPt(bl, full.bl, land),
  )

  const scale0 = lerp(1.12, 1, settle)
  const scale1 = lerp(3.05, 1.38, land)

  return {
    settle,
    unroll,
    enter,
    land,
    world: cam3d({
      x: lerp(lerp(-1.6, 0, settle), 12.4, land),
      y: lerp(1.2, 0, settle),
      scale: reduced ? 1.38 : lerp(scale0, scale1, enter),
      origin: `${lerp(64, 50, land)}% ${lerp(46, 52, land)}%`,
    }),
    muralClip: clip,
    scrollOpacity: reduced ? 1 - unroll : 1 - filmEase(smoothstep(0.52, 0.78, t)),
  }
}

export function sedimentBeat(t, reduced) {
  const { u, v, r } = UV.s04Portal
  const push = reduced ? 1 : lerp(1, 1.4, holdAir(smoothstep(0, 0.48, t), 0.08, 0))
  const reveal = reduced ? (t > 0.4 ? 1 : 0) : filmEase(smoothstep(0.28, 0.62, t))
  const toB = reduced ? (t > 0.36 ? 1 : 0) : filmEase(smoothstep(0.24, 0.5, t))
  const toTx = reduced ? (t > 0.72 ? 1 : 0) : filmEase(smoothstep(0.58, 0.88, t))
  const rise = reduced ? (t > 0.42 ? 1 : 0) : filmEase(smoothstep(0.32, 0.78, t))
  const clipR = lerp(r * 140, 78, reveal)
  return {
    a: {
      ...cam3d({
        scale: push,
        origin: `${u * 100}% ${v * 100}%`,
      }),
      opacity: 1 - toB * 0.9,
    },
    circle: `circle(${clipR}% at ${u * 100}% ${v * 100}%)`,
    rise: `inset(${(1 - rise) * 100}% 0 0 0)`,
    bOpacity: toB * (1 - toTx * 0.15),
    txOpacity: toTx,
    bScale: lerp(r / 0.21, 1, reveal),
    bTy: lerp((v - 0.5) * 100, 0, reveal),
  }
}

export function thresholdBeat(t, reduced) {
  const { u, v } = UV.s06Point
  const open = reduced ? smoothstep(0, 0.4, t) : filmEase(smoothstep(0.06, 0.78, t))
  const pull = reduced ? 0 : holdAir(t, 0.18, 0.12)
  return {
    plate: cam3d({
      scale: lerp(1.16, 1, filmEase(smoothstep(0.12, 1, t))),
      origin: `${u * 100}% ${v * 100}%`,
    }),
    clip: `circle(${lerp(2.4, 82, open)}% at ${u * 100}% ${v * 100}%)`,
    pullback: lerp(1, 0.9, pull),
  }
}

export function nextPlates(p) {
  if (p < 0.08) return [ASSETS.river, ASSETS.dropHero]
  if (p < 0.18) return [ASSETS.river, ASSETS.scroll]
  if (p < 0.3) return [ASSETS.scroll, ASSETS.s02]
  if (p < 0.42) return [ASSETS.s02]
  if (p < 0.55) return [ASSETS.s03]
  if (p < 0.66) return [ASSETS.s04a, ASSETS.s04b]
  if (p < 0.78) return [ASSETS.s04tx, ASSETS.s05, ASSETS.s05hg]
  if (p < 0.92) return [ASSETS.s06]
  return []
}

export function preloadUrl(url) {
  if (!url) return
  const img = new Image()
  img.decoding = 'async'
  img.src = url
}
