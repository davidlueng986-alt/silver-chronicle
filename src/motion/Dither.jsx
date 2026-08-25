import { useEffect, useRef } from 'react'
import { localProgress, smoothstep } from './timeline.js'

const BAYER8 = [
  [0, 32, 8, 40, 2, 34, 10, 42],
  [48, 16, 56, 24, 50, 18, 58, 26],
  [12, 44, 4, 36, 14, 46, 6, 38],
  [60, 28, 52, 20, 62, 30, 54, 22],
  [3, 35, 11, 43, 1, 33, 9, 41],
  [51, 19, 59, 27, 49, 17, 57, 25],
  [15, 47, 7, 39, 13, 45, 5, 37],
  [63, 31, 55, 23, 61, 29, 53, 21],
]

export default function Dither({ progress, reduced }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return undefined

    const CELL = 8
    let w = 0
    let h = 0

    const resize = () => {
      const parent = canvas.parentElement
      w = Math.max(1, Math.ceil((parent?.clientWidth ?? 1) / CELL))
      h = Math.max(1, Math.ceil((parent?.clientHeight ?? 1) / CELL))
      canvas.width = w
      canvas.height = h
    }

    resize()
    const ro = new ResizeObserver(resize)
    if (canvas.parentElement) ro.observe(canvas.parentElement)

    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { alpha: true })
    const { width: w, height: h } = canvas
    if (!w || !h) return

    const local = localProgress(progress, 0.66, 0.78)
    const gate = smoothstep(0.3, 0.38, local) * (1 - smoothstep(0.52, 0.62, local))
    if (gate < 0.01 || reduced) {
      ctx.clearRect(0, 0, w, h)
      canvas.style.opacity = '0'
      return
    }

    const img = ctx.createImageData(w, h)
    const data = img.data
    const threshold = smoothstep(0.32, 0.55, local) * 64

    for (let y = 0; y < h; y += 1) {
      for (let x = 0; x < w; x += 1) {
        const b = BAYER8[y & 7][x & 7]
        const on = b < threshold
        const i = (y * w + x) * 4
        data[i] = 23
        data[i + 1] = 23
        data[i + 2] = 19
        data[i + 3] = on ? 0 : Math.round(210 * gate)
      }
    }

    ctx.putImageData(img, 0, 0)
    canvas.style.opacity = String(gate)
  }, [progress, reduced])

  return <canvas ref={ref} className="dither-layer" aria-hidden="true" />
}
