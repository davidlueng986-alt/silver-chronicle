export const BASE = import.meta.env.BASE_URL

export const plate = (file) => `${BASE}art/desktop/${file}`
export const svgUrl = (file) => `${BASE}svg/${file}`
export const grainUrl = () => `${BASE}grain.png`

export const WINDOWS = {
  S01: [0.0, 0.12],
  S02: [0.12, 0.32],
  S03: [0.32, 0.46],
  S04: [0.46, 0.69],
  S05: [0.69, 0.88],
  S06: [0.88, 1.0],
}

export const UV = {
  s02End: { u: 0.968, v: 0.7 },
  s03Head: { u: 0.508, v: 0.7 },
  s04Portal: { u: 0.5, v: 0.75, r: 0.06375 },
  s05Eye: { u: 0.476, v: 0.3, r: 0.017 },
  s05Catch: { u: 0.468, v: 0.292 },
  s06Point: { u: 0.5, v: 0.5 },
}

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

export function sceneOpacity(p, start, end, fade = 0.016) {
  const fadeIn = start <= 0 ? 1 : smoothstep(start - fade, start + fade * 0.35, p)
  const fadeOut = end >= 1 ? 1 : 1 - smoothstep(end - fade * 0.35, end + fade, p)
  return clamp(Math.min(fadeIn, fadeOut))
}

export function camS02(t, reduced) {
  if (reduced) return { transform: 'none', transformOrigin: '50% 50%' }
  const x = lerp(12.4, -12.4, t)
  return {
    transform: `translate3d(${x}%, 0, 0) scale(1.38)`,
    transformOrigin: '50% 52%',
  }
}

export function camS03(t, reduced) {
  if (reduced) return { transform: 'none', transformOrigin: '50.8% 70%' }
  const s = lerp(1.02, 1.26, t)
  return {
    transform: `scale(${s})`,
    transformOrigin: '50.8% 78%',
  }
}

export function nextScene(p) {
  if (p < 0.12) return ['silver_s02_history_v01.jpg']
  if (p < 0.32) return ['silver_s03_valley_v01.jpg']
  if (p < 0.46) return ['silver_s04a_sediment_v01.jpg', 'silver_s04b_microbes_v01.jpg']
  if (p < 0.69) {
    return ['silver_s04b_microbes_transformed_v01.jpg', 'silver_s05_altarpiece_v01.jpg']
  }
  if (p < 0.88) return ['silver_s06_threshold_v01.jpg']
  return []
}
